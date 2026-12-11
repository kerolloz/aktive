<h1 align="left">Aktive 🟩
<a target="_blank" href="https://fastify.io"><img alt="fastify" align="right" src="https://img.shields.io/static/v1?logo=fastify&label=&message=Fastify&style=for-the-badge&color=grey"/></a>
<a target="_blank" href="https://railway.app/"><img alt="Railway" align="right" src="https://img.shields.io/static/v1?label=&message=Railway&style=for-the-badge&color=grey&logo=railway" /></a>
</h1>

Aktive is a simple web service. It returns a badge (or JSON) that shows your rank among other GitHub users from your country according to your GitHub contributions.

> [!NOTE]
> Aktive depends on the data provided by [ashkulz/committers.top](https://github.com/ashkulz/committers.top).
> So please make sure that your name appears on your country list here [committers.top](https://committers.top).

## Docs

> [!NOTE]
> You can also check the Swagger [API documentation](https://aktive.kerolloz.dev/swagger) for more details.

### Endpoints

> Base URL: <https://aktive.kerolloz.dev>

#### GET `/`

Redirects to this repository.

---

#### GET `/:country/:username`

- Returns a [shields.io](https://shields.io) badge (SVG image) with your rank.
- If you're not on your country's list, it returns a grey `user not found` badge instead.

##### Parameters

- `country` - Your country as it appears in committers.top URLs, e.g. `egypt` or `united_states` (make sure it's visible on your profile).
- `username` - Your GitHub username (not case-sensitive).

##### Query Parameters

- `style` - Set the style of the badge. Can be one of `flat`, `flat-square`, `for-the-badge`, `plastic`, or `social`. Defaults to `flat`.
- `label` - Set the left-hand-side text. Defaults to `Most Active GitHub User Rank`.
- `color` - Set the background of the right part (hex, rgb, rgba, hsl, hsla and css named colors supported). Defaults to `brightgreen`.
- `labelColor` - Set the background of the left part (hex, rgb, rgba, hsl, hsla and css named colors supported). Defaults to `grey`.
- `rnkPrefix` - Set prefix to display before the rank value. Defaults to `""` empty string.
- `rnkSuffix` - Set suffix to display after the rank value. Defaults to `""` empty string.

##### Examples

> `![badge](https://aktive.kerolloz.dev/egypt/kerolloz)`  
> ![badge](https://aktive.kerolloz.dev/egypt/kerolloz)

> `![badge](https://aktive.kerolloz.dev/egypt/kerolloz?style=flat-square&color=blue)`  
> ![badge](https://aktive.kerolloz.dev/egypt/kerolloz?style=flat-square&color=blue)  

> `![badge](https://aktive.kerolloz.dev/egypt/kerolloz?label=Most%20Active%20GitHub%20User%20In%20Egypt&labelColor=white&rnkPrefix=Rank%20)`  
> ![badge](https://aktive.kerolloz.dev/egypt/kerolloz?label=Most%20Active%20GitHub%20User%20In%20Egypt&labelColor=white&rnkPrefix=Rank%20)

> `![badge](https://aktive.kerolloz.dev/egypt/kerolloz?label=&color=cyan&style=for-the-badge&rnkPrefix=Ranked%20&rnkSuffix=%20In%20Egypt)`  
> ![badge](https://aktive.kerolloz.dev/egypt/kerolloz?label=&color=cyan&style=for-the-badge&rnkPrefix=Ranked%20&rnkSuffix=%20In%20Egypt)

---

#### GET `/rank/:country/:username`

<a target="_blank" href="https://reqbin.com/c-cfnphfal ">
  <img align="right" alt="Try it" src="https://img.shields.io/badge/-Try%20it-white?style=for-the-badge" />
</a>

- Returns a JSON object with your rank.

Same `country` and `username` parameters as [GET `/:country/:username`](#get-countryusername). It takes no query parameters, and returns `400` with `{"rank": null}` if the user isn't found.

##### Example

```bash
$ curl https://aktive.kerolloz.dev/rank/egypt/kerolloz

{
    "rank": "226th"
}
```
