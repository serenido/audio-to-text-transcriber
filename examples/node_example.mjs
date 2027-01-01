import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor("serenido/audio-to-text-transcriber").call({
    "urls": [
        "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"
    ]
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
