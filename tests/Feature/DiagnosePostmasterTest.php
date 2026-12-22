<?php

namespace Tests\Feature;

use App\Console\Commands\DiagnosePostmaster;
use App\Models\Domain;
use App\Models\Mailbox;
use App\Services\Gmail\GmailClientFactory;
use Google\Client;
use Google\Service\PostmasterTools;
use Google\Service\PostmasterTools\Domain as PostmasterDomain;
use Google\Service\PostmasterTools\ListDomainsResponse;
use Google\Service\PostmasterTools\Resource\Domains;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Mockery;
use Tests\TestCase;

class DiagnosePostmasterTest extends TestCase
{
    use RefreshDatabase;

    /** @param  list<string>  $seen  domains Postmaster lists for the account */
    protected function fakeGoogle(string $tokenScopes, array $seen): void
    {
        Http::fake(['oauth2.googleapis.com/tokeninfo*' => Http::response(['scope' => $tokenScopes])]);

        $client = new Client;
        $client->setAccessToken(['access_token' => 'ya29.test']);

        $listed = new ListDomainsResponse;
        $listed->setDomains(array_map(function (string $name) {
            $domain = new PostmasterDomain;
            $domain->setName('domains/'.$name);
            $domain->setVerificationState(PostmasterDomain::VERIFICATION_STATE_VERIFIED);

            return $domain;
        }, $seen));

        $domains = Mockery::mock(Domains::class);
        $domains->shouldReceive('listDomains')->andReturn($listed);
        $service = Mockery::mock(PostmasterTools::class);
        $service->domains = $domains;

        $factory = Mockery::mock(GmailClientFactory::class);
        $factory->shouldReceive('authorizedClientFor')->andReturn($client);
        $factory->shouldReceive('postmasterFor')->andReturn($service);
        $this->app->instance(GmailClientFactory::class, $factory);
    }

    public function test_it_tells_a_token_that_lost_the_scope_from_one_that_kept_it(): void
    {
        $domain = Domain::factory()->create(['name' => 'iclicksee.test']);
        Mailbox::factory()->withPostmasterScope()->create(['domain_id' => $domain->id, 'email' => 'sean@iclicksee.test']);

        // The record says the scope was granted; Google says the token only has Gmail.
        $this->fakeGoogle('https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/gmail.readonly', ['iclicksee.test', 'viewsmax.test']);

        $this->artisan(DiagnosePostmaster::class, ['email' => 'sean@iclicksee.test'])
            ->expectsOutputToContain('stored scopes say Postmaster: yes')
            ->expectsOutputToContain('token really carries Postmaster: NO')
            ->expectsOutputToContain('sees iclicksee.test · verified')
            ->expectsOutputToContain('sees viewsmax.test · verified')
            ->assertSuccessful();
    }

    public function test_a_healthy_token_reads_as_yes(): void
    {
        Mailbox::factory()->withPostmasterScope()->create(['email' => 'ok@example.test']);
        $this->fakeGoogle(PostmasterTools::POSTMASTER_TRAFFIC_READONLY, []);

        $this->artisan(DiagnosePostmaster::class)
            ->expectsOutputToContain('token really carries Postmaster: yes')
            ->expectsOutputToContain('lists no domains')
            ->assertSuccessful();
    }
}
