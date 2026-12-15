# Monitoring

Install the charts:

```bash
helm upgrade --install prom prometheus-community/prometheus \
  --namespace monitoring \
  --create-namespace \
  --values prom-values.yaml

helm upgrade --install loki grafana/loki \
  --namespace monitoring \
  --values loki-values.yaml

helm upgrade --install k8smon grafana/k8s-monitoring \
  --namespace monitoring \
  --values k8smon-values.yaml

helm upgrade --install grafana grafana/grafana \
  --namespace monitoring \
  --values grafana-values.yaml
```

Run the following to confirm everything is up before proceeding:

```bash
helm list --namespace monitoring
kubectl get svc --namespace monitoring
kubectl get pods --namespace monitoring
```

Set up a port forward to the service:

```bash
kubectl port-forward --namespace monitoring svc/grafana 3000:80
```

Now access http://localhost:3000 with a browser and use the credentials `admin`/`admin` to log in.
