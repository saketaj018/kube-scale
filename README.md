# KubeScale

Explore how CPU targets and replica limits shape Kubernetes autoscaling.

[Launch interactive lab](https://saketaj018.github.io/kube-scale/) · [Model](model.js) · [Test suite](test.js)

## Try this experiment

Lower maximum pods to 5, then increase the burst. Amber bars mark minutes when desired capacity exceeds the cap.

## How it works

Each minute uses a fixed CPU load across equal requests. The model rounds up total demand divided by the target, applies 10% tolerance and caps replicas. It skips stabilization, scaling rate limits, startup delays and missing metrics. The exported HPA requires a traffic-demo Deployment with CPU requests and a working resource metrics API. Burst size only affects this simulation.

## Run and validate

Open index.html locally or serve this directory with `python -m http.server 8080`. Run `node --test test.js` with Node 20+. GitHub Actions runs the tests on pushes and pull requests.

Download the generated Kubernetes JSON and review it. To check it without persisting changes on a configured test cluster, run `kubectl apply --dry-run=server -f kube-scale.json`. The browser never connects to a cluster.
