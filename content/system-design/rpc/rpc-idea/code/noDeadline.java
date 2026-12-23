// No deadline: if the server hangs, this thread waits forever,
// and every request that reaches this line piles up behind it.
AddReply reply = calc.add(request);

// With a deadline: the call fails with DEADLINE_EXCEEDED after 2 s.
// The server may still have done the work: a timeout does not mean "did not run".
AddReply reply2 = calc.withDeadlineAfter(2, TimeUnit.SECONDS).add(request);
