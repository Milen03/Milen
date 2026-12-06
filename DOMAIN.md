# Свързване на собствен домейн към сайта (Firebase Hosting)

Сайтът сега е на `https://milen-project-482409.web.app`.
Тук са стъпките, за да работи и на домейн като `milenatanasov.com`.

## 1. Купи домейн

Регистратори с добри цени и лесни DNS настройки:

- **Cloudflare Registrar**: продава на себестойност, без надценки
- **Porkbun** или **Namecheap**: евтини, с лесен интерфейс
- За **.bg** домейн: **Register.BG** (официалният регистър) или хостинг фирма (Superhosting, ICDSoft)

`.com` струва около 10–15 $ на година. Ако клиентите ти са в България, `.bg` или `.com` са най-добрият избор.

## 2. Добави домейна във Firebase

1. Отвори [Firebase Console](https://console.firebase.google.com/project/milen-project-482409/hosting) → **Hosting**.
2. Натисни **Add custom domain**.
3. Въведи домейна без `www` (напр. `milenatanasov.com`).
4. Firebase ще ти покаже DNS записи:
   - **TXT** запис: доказва, че домейнът е твой
   - **A** записи (IP адреси): насочват домейна към Firebase
5. Отвори DNS настройките при регистратора и добави **точно** записите от Firebase.
   Изтрий старите A/AAAA записи за `@`, които регистраторът е сложил по подразбиране (например "parking" страница).
   - В Cloudflare записите трябва да са **DNS only** (сив облак), не Proxied.
6. Повтори **Add custom domain** за `www.milenatanasov.com` и избери
   **Redirect to milenatanasov.com**, така двата адреса водят към един и същ сайт.

DNS промените влизат в сила от няколко минути до 24 часа.
След това Firebase сам издава безплатен SSL сертификат (https). Статусът в конзолата става **Connected**.

## 3. Разреши новия домейн в бекенда (контактната форма)

Контактната форма праща заявки към REST API-то в Cloud Run. API-то приема заявки само от
адресите, които са разрешени в CORS. Без тази стъпка формата **няма да работи** от новия домейн.

Не е нужна промяна в кода. Добави променлива на средата в Cloud Run:

1. [Cloud Run](https://console.cloud.google.com/run) → услугата **rest-api** → **Edit & deploy new revision**.
2. **Variables & Secrets** → **Add variable**:
   - Име: `ALLOWED_ORIGINS`
   - Стойност: `https://milenatanasov.com,https://www.milenatanasov.com`
3. **Deploy**.

Или от терминала:

```bash
gcloud run services update rest-api --region europe-west4 \
  --update-env-vars "^@^ALLOWED_ORIGINS=https://milenatanasov.com,https://www.milenatanasov.com"
```

(Първо трябва да е деплойната новата версия на `Rest-api/config/config.js`, която чете `ALLOWED_ORIGINS`.)

## 4. Направи сайта откриваем в Google

Самият домейн не стига. Google трябва да знае за сайта:

1. Отвори [Google Search Console](https://search.google.com/search-console) → **Add property** → **Domain**.
2. Въведи домейна и добави TXT записа, който ти дава, при регистратора.
3. След като е потвърден: **URL inspection** → въведи адреса на сайта → **Request indexing**.
4. Направи профил в [Google Business Profile](https://business.google.com) с линк към сайта.
   За местни клиенти ("уеб разработчик Велико Търново") това помага най-много.

Сайтът вече има `meta description`, Open Graph тагове (за хубав преглед при споделяне във
Facebook/Viber/LinkedIn) и `robots.txt`.

## 5. След като имаш домейна

Кажи ми го и ще добавя:

- `<link rel="canonical">`, `og:url` и пълен адрес за `og:image` (някои мрежи не показват снимка с относителен път)
- `sitemap.xml` и линк към него в `robots.txt`
- домейна директно в кода на CORS (по желание, вместо променливата на средата)
