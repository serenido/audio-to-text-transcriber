import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("serenido/audio-to-text-transcriber").call(run_input={
    "urls": [
        "https://raw.githubusercontent.com/ggml-org/whisper.cpp/master/samples/jfk.wav"
    ]
})

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
