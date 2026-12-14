# Ping Pong

Turn the Dockerfile to an image:

```bash
docker build . -t ping-pong
```

Use local images with k3d:

```bash
k3d image import ping-pong
```

Apply the deployment with `apply` command using declarative configuration with YAML:

```bash
kubectl apply -f manifests/deployment.yaml
```

Restart the deployment:

```bash
kubectl rollout restart deployment ping-pong-dep
```

List all objects of a resource:

```bash
ping-pong % kubectl get pods                                                     
NAME                               READY   STATUS    RESTARTS   AGE
ping-pong-dep-964bcc6f5-7gvvx       1/1     Running   0          6s
```

See the output:

```bash
ping_pong % kubectl logs -f ping-pong-dep-964bcc6f5-7gvvx                                      

> app1@1.0.0 start
> node index.js

Server started in port 3456
```

### 2.7 Use `secret.enc.yaml`

Create a key-pair first:

```bash
$ age-keygen -o key.txt
  Public key: age17mgq9ygh23q0cr00mjn0dfn8msak0apdy0ymjv5k50qzy75zmfkqzjdam4
```

Encrypt the values in the file `secret.yaml`:

```bash
$ sops --encrypt \
       --age age17mgq9ygh23q0cr00mjn0dfn8msak0apdy0ymjv5k50qzy75zmfkqzjdam4 \
       --encrypted-regex '^(data)$' \
       secret.yaml > secret.enc.yaml
```

Prisma init:

```bash
npx prisma init --datasource-provider postgresql --generator-provider prisma-client-js
```