create extension if not exists pg_cron;
select cron.schedule('raahi-expired-checkin-cleanup','* * * * *', $job$
update raahi_private.members set lat=null,lon=null,last_update=null
 where last_update is not null and (last_update <= now()-interval '2 minutes' or share_until is null or share_until<=now());
update raahi_private.members set share_until=null
 where share_until is not null and share_until<=now();
$job$);
