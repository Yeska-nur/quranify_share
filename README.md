# Quranify Share

Гостевая (неавторизованная) страница, открывающаяся по share-ссылке на чтеца.
Отдаёт правильные `og:title` / `og:description` / `og:image` для Telegram,
WhatsApp, iMessage и т.д. — это то, чего Framer сделать не может.

## Структура

- `app/reciter/[id]/page.js` — сама страница. Здесь же `generateMetadata()`,
  который на сервере генерирует мета-теги под конкретного чтеца.
- `app/api/og/[id]/route.js` — рисует превью-картинку 1200×630 на лету.
- `components/ReciterShare.js` — визуал страницы (клиентский компонент).
- `lib/reciters.js` — **единственное место, которое нужно поменять**,
  когда будут реальные данные. Сейчас там моки.

## Как задеплоить

1. Загрузите все файлы из этой папки в свой GitHub-репозиторий
   (GitHub → Add file → Upload files → перетащите всю папку).
2. В Vercel: Add New Project → выберите этот репозиторий → Deploy.
   Framework Preset Vercel определит сам («Next.js»).
3. После деплоя Vercel даст временный адрес вида
   `your-project.vercel.app`. Проверка:
   `your-project.vercel.app/reciter/1`

## Как проверить, что превью работает

- Кинуть ссылку самому себе в Telegram
- https://developers.facebook.com/tools/debug/ (Facebook Sharing Debugger,
  использует тот же протокол Open Graph)

## Когда будет готов свой домен

В Vercel: Project → Settings → Domains → добавить `share.quranify.pro`,
и на стороне регистратора домена прописать CNAME на адрес, который
покажет Vercel.

## Когда будут реальные данные чтецов

Откройте `lib/reciters.js`, замените тело функции `getReciter()` на
`fetch()` к вашему настоящему API — форма возвращаемых данных должна
остаться такой же (name, country, flag, photo, surahCount, surahs[]).
