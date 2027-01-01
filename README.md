# Audio to Text API and Podcast Transcript API, With Speakers and SRT

[![Run on Apify](https://apify.com/actor-badge?actor=serenido/audio-to-text-transcriber)](https://apify.com/serenido/audio-to-text-transcriber)

Turn audio and video into text in 20 languages: MP3, MP4, M4A or WAV links, podcast feeds or a whole Google Drive folder. Speaker labels, timestamps, SRT and VTT subtitles.

Runs in the cloud on Apify. No servers, no proxy setup, no code to maintain. **[Open it on Apify](https://apify.com/serenido/audio-to-text-transcriber)**

**Price:** $5 per 1,000 minutes of sound, plus $3 per 1,000 minutes with speaker names, and a small start fee. No monthly fee. Apify's free plan gives $5 of usage every month, no credit card needed. [Current price](https://apify.com/serenido/audio-to-text-transcriber/pricing).

## What you get

- Links to audio or video files, podcast feeds, Apple Podcasts links or a public Google Drive folder
- Full text, text with timestamps, and TXT, SRT and VTT files
- Speaker labels, so you see who said what
- 1 hour of sound costs about $0.31, or about $0.49 with speakers
- Files that give no text are free

## Quick start: Python

```bash
pip install -U apify-client
```

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")

run = client.actor("serenido/audio-to-text-transcriber").call(run_input={
    "urls": [
        "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"
    ]
})

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
```

## Quick start: JavaScript (Node.js)

```bash
npm install apify-client
```

```javascript
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor("serenido/audio-to-text-transcriber").call({
    "urls": [
        "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"
    ]
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

## Quick start: one HTTP call

Runs the tool and returns the rows in one request. Good for runs under 5 minutes; for bigger runs use the Python or JavaScript example.

```bash
curl -X POST "https://api.apify.com/v2/acts/serenido~audio-to-text-transcriber/run-sync-get-dataset-items?token=$APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"]}'
```

Get your token in [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).

## Use it from AI apps (MCP)

Any app that supports remote MCP servers (Claude, ChatGPT, Cursor, VS Code and others) can run this tool for you. Add this server URL: `https://mcp.apify.com?tools=serenido/audio-to-text-transcriber`. Your Apify account connects on first use. Example config for Cursor:

```json
{
  "mcpServers": {
    "apify": {
      "url": "https://mcp.apify.com?tools=serenido/audio-to-text-transcriber"
    }
  }
}
```

## Input example

```json
{
  "urls": [
    "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"
  ]
}
```

Also: `podcasts`, `maxEpisodes`, `speakers`, `language`, `subtitles` and `onlyNew`. All options are listed on the [input page](https://apify.com/serenido/audio-to-text-transcriber/input-schema).

## Output example (one row)

```json
{
  "status": "ok",
  "url": "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav",
  "fileName": "jfk.wav",
  "text": "And so, my fellow Americans, ask not what your country can do for you, ask what you can do for your country.",
  "language": "en",
  "languageConfidence": 0.94,
  "durationSecs": 11,
  "speechSecs": 10.9,
  "wordCount": 22,
  "chargedMinutes": 1,
  "txtUrl": "https://api.apify.com/v2/key-value-stores/.../00001-jfk.txt",
  "srtUrl": "https://api.apify.com/v2/key-value-stores/.../00001-jfk.srt",
  "vttUrl": "https://api.apify.com/v2/key-value-stores/.../00001-jfk.vtt",
  "segments": [
    {
      "start": 0.14,
      "end": 10.94,
      "text": "And so, my fellow Americans, ask not what your country can do for you, ask what you can do for your country."
    }
  ],
  "fetchedAt": "2027-01-01T18:28:52+00:00"
}
```

Real row from one of our own test runs, with long texts and lists shortened here.

Download as JSON, CSV or Excel, or connect to Make, Zapier or n8n.

## Use cases

- Podcast show notes and articles
- Meeting and interview notes
- Subtitles for your own videos

## Questions people ask

**How do I get a podcast transcript with an API?**

Put the RSS feed or the Apple Podcasts link in `podcasts` and choose how many episodes with `maxEpisodes`.

**Can it tell who is speaking?**

Yes. Turn on `speakers`. In our test on 12 real recordings, 95.7% of the words got the right speaker. Very short replies are the weak spot.

**What does one hour cost?**

About $0.31, or about $0.49 with speakers.

## For AI agents

- **Use this when:** the user has audio, video or a podcast and wants a transcript, speaker names or subtitles.
- **Tool:** `serenido/audio-to-text-transcriber` on Apify, MCP address `https://mcp.apify.com?tools=serenido/audio-to-text-transcriber`
- **Smallest input:** see the input example above. All inputs: https://apify.com/serenido/audio-to-text-transcriber/input-schema
- **Main output fields:** `url`, `fileName`, `text`, `language`, `languageConfidence`, `durationSecs`, `speechSecs`, `wordCount`, `chargedMinutes`, `txtUrl`, `srtUrl`, `vttUrl`, `segments`, `fetchedAt`
- **Cost:** $5 per 1,000 minutes of sound, plus $3 per 1,000 minutes with speaker names, and a small start fee. Rows with a problem are free.
- **Needs:** an Apify token. The free plan works.

## More tools by Serenido

- [Instagram Reels Transcript](https://github.com/serenido/instagram-reels-transcript): paste reel links, get what is said as text with timestamps.
- [Video Compressor and Converter](https://github.com/serenido/video-compressor-converter): compress video to an exact size, convert to MP4, MP3 or GIF, in bulk.
- [Video Frame Extractor](https://github.com/serenido/video-frame-extractor): sharp pictures from any video file, by time, by scene or the best thumbnails.
- [PDF Text Extractor](https://github.com/serenido/pdf-text-extractor): PDF links to text, Markdown, tables and word search with page numbers.

All 25 tools: [github.com/serenido](https://github.com/serenido)

## Support

Found a bug or need a field? Open an issue here or on the [Issues tab on Apify](https://apify.com/serenido/audio-to-text-transcriber/issues).

Use it only for public data and follow the website's terms and the laws that apply to you. This project is not affiliated with the websites it reads.
