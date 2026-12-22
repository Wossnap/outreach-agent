<?php

namespace App\Console\Commands;

use App\Models\Mailbox;
use App\Services\Gmail\GmailClientFactory;
use Google\Service\Exception as GoogleException;
use Google\Service\PostmasterTools;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use RuntimeException;

/**
 * Asks Google two questions the sync cannot answer from its own records:
 * which scopes the access token it holds really carries, and which domains
 * the account can see in Postmaster Tools. A 403 on its own does not say
 * which of the two is wrong.
 */
class DiagnosePostmaster extends Command
{
    protected $signature = 'postmaster:diagnose {email? : One connected mailbox; every scoped mailbox when omitted}';

    protected $description = 'Check what Google says about a mailbox\'s Postmaster Tools access';

    public function handle(GmailClientFactory $clients): int
    {
        $mailboxes = Mailbox::query()
            ->whereNotNull('google_refresh_token')
            ->when($this->argument('email'), fn ($q, $email) => $q->where('email', mb_strtolower($email)))
            ->orderBy('email')
            ->get();

        if ($mailboxes->isEmpty()) {
            $this->error('No connected mailbox matches.');

            return self::FAILURE;
        }

        foreach ($mailboxes as $mailbox) {
            $this->line("<info>{$mailbox->email}</info>");
            $this->line('  stored scopes say Postmaster: '.($mailbox->hasScope(PostmasterTools::POSTMASTER_TRAFFIC_READONLY) ? 'yes' : 'no'));

            try {
                $client = $clients->authorizedClientFor($mailbox);
            } catch (RuntimeException $e) {
                $this->line('  <comment>'.$e->getMessage().'</comment>');

                continue;
            }

            $granted = $this->grantedScopes($client->getAccessToken()['access_token'] ?? '');

            if ($granted === null) {
                $this->line('  Google would not describe the token (tokeninfo failed).');
            } else {
                $carries = in_array(PostmasterTools::POSTMASTER_TRAFFIC_READONLY, $granted, true);
                $this->line('  token really carries Postmaster: '.($carries ? 'yes' : '<comment>NO</comment> — reconnect the mailbox and leave every permission ticked on Google\'s consent screen'));
            }

            try {
                $domains = $clients->postmasterFor($mailbox)->domains->listDomains()->getDomains() ?? [];

                if ($domains === []) {
                    $this->line('  Postmaster Tools lists <comment>no domains</comment> for this account.');
                }

                foreach ($domains as $domain) {
                    $this->line('  sees '.str_replace('domains/', '', $domain->getName()).' · '.strtolower((string) $domain->getVerificationState()));
                }
            } catch (GoogleException $e) {
                $reason = $e->getErrors()[0]['message'] ?? $e->getMessage();
                $this->line("  listing domains failed (HTTP {$e->getCode()}: {$reason})");
            }
        }

        return self::SUCCESS;
    }

    /** @return list<string>|null */
    protected function grantedScopes(string $accessToken): ?array
    {
        if ($accessToken === '') {
            return null;
        }

        $response = Http::get('https://oauth2.googleapis.com/tokeninfo', ['access_token' => $accessToken]);

        if (! $response->ok()) {
            return null;
        }

        return array_values(array_filter(explode(' ', (string) $response->json('scope', ''))));
    }
}
