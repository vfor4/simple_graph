// application.properties
//   server.shutdown=graceful                          # the default since Spring Boot 3.4 ("immediate" before)
//   spring.lifecycle.timeout-per-shutdown-phase=20s   # how long each shutdown phase may wait (default 30s)
//
// Kubernetes Deployment, pod spec
//   terminationGracePeriodSeconds: 45                 # after this, the pod gets SIGKILL
//   containers:
//   - name: app
//     lifecycle:
//       preStop:
//         exec:
//           command: ["sh", "-c", "sleep 10"]         # let the Service stop routing here first
//
// Time budget: 10 s preStop + 20 s for requests + a few s to close pools < 45 s
