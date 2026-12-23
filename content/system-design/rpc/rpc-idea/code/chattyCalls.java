// Looks harmless as a local loop: 100 calls, nanoseconds each.
// As remote calls: 100 network round trips, about 1 ms each in one data center,
// and any one of them can fail halfway through the loop.
List<String> names = new ArrayList<>();
for (long id : orderIds) {
    names.add(users.getUser(GetUserRequest.newBuilder().setId(id).build()).getName());
}

// Remote-aware: one call carries the whole batch.
BatchGetUsersReply reply = users.batchGetUsers(
        BatchGetUsersRequest.newBuilder().addAllIds(orderIds).build());
