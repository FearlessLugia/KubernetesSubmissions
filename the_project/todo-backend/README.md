# Todo Backend

Turn the Dockerfile to an image:

```bash
docker build . -t todo-backend
```

Use local images with k3d:

```bash
k3d image import todo-backend
```

Apply the deployment with `apply` command using declarative configuration with YAML:

```bash
kubectl apply -f manifests/deployment.yaml
```

Restart the deployment:

```bash
kubectl rollout restart deployment todo-backend-dep
```

List all objects of a resource:

```bash
todo-backend % kubectl get pods                                                     
NAME                                  READY   STATUS    RESTARTS   AGE
todo-backend-dep-845b7f6d4c-jsgpg     1/1     Running   0          3s
```

See the output:

```bash
 todo-backend % kubectl logs -f todo-backend-dep-845b7f6d4c-jsgpg

> todo-backend@1.0.0 start
> node index.js

Server started in port 3456
```

### 2.8 Use `secret.enc.yaml`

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

### 2.9 CronJob

Run a single job from `CronJob` for testing:

```bash
kubectl create job --from=cronjob/wiki-random wiki-test -n project
```
