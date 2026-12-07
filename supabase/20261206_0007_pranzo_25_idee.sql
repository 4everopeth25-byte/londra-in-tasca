-- Tre idee per il pranzo del 25/12 (inserite da Francesco il 06/12/2026). Prezzi letti su OpenTable e sul sito del locale il 06/12: da riconfermare in prenotazione.
-- Se un titolo esiste già non viene duplicato.
insert into public.proposals (campaign_id, participant_id, titolo, categoria, descrizione, indirizzo, maps_url, sito_url, zona, note_org)
select c.id, p.id, v.titolo, v.categoria, v.descrizione, v.indirizzo, v.maps_url, v.sito_url, v.zona, v.note_org
from public.campaigns c
join public.participants p on p.campaign_id = c.id and lower(p.nome) = 'francesco'
cross join (values
  ($q$Wilde Hampstead, pranzo di Natale 25/12$q$, $q$ristoranti$q$, $q$Pranzo di Natale a menu fisso, 75 £ a persona (OpenTable), tavolo per 5 alle 13:15 o alle 12:30. Valutazione 4,8. Il 25 non ci sono metro né bus: serve Uber (circa 12 km da Buckingham Palace, 40 minuti, stima). Da chiedere: menu del giorno, menu bambini, condizioni di pagamento.$q$, $q$The Oren, 120 West Heath Road, London NW3 7TU$q$, $q$https://www.google.com/maps/search/?api=1&query=Wilde+Hampstead+The+Oren+120+West+Heath+Road+London+NW3+7TU$q$, $q$https://wildehampstead.com/$q$, $q$Hampstead (zona 3)$q$, $q$m=?;ll=51.5605,-0.196;z=3$q$),
  ($q$Scoff & Banter, Canary Wharf, pranzo 25/12$q$, $q$ristoranti$q$, $q$Cucina britannica. Menu del 25/12 a 85 £ a persona su OpenTable (voto 3,9: il più basso del gruppo). Zona lontana da King's Cross, il 25 solo Uber o taxi. Da chiedere: menu del giorno, menu bambini, condizioni di pagamento.$q$, $q$Canary Wharf, London$q$, $q$https://www.google.com/maps/search/?api=1&query=Scoff+and+Banter+Canary+Wharf+London$q$, $q$https://www.scoffandbanter.com/location/canarywharf-en.html$q$, $q$Canary Wharf (zona 2)$q$, $q$m=?;z=2$q$),
  ($q$La Petite Colline, Muswell Hill, pranzo 25/12$q$, $q$ristoranti$q$, $q$Bistrot francese. Menu di Natale a 48,95 £ (bambini) e 56,95 £ (adulti) più 12,5% di servizio, dal sito del locale. Il più economico dei tre. Il 25 solo Uber o taxi, zona nord di Londra. Da chiedere: menu del giorno, menu bambini, condizioni di pagamento.$q$, $q$Muswell Hill, London N10$q$, $q$https://www.google.com/maps/search/?api=1&query=La+Petite+Colline+Muswell+Hill+London$q$, $q$https://lapetitecolline.co.uk/$q$, $q$Muswell Hill (zona 3)$q$, $q$m=?;z=3$q$)
) as v(titolo, categoria, descrizione, indirizzo, maps_url, sito_url, zona, note_org)
where c.codice = 'LONDRA2026'
on conflict (campaign_id, titolo_norm) do nothing;
