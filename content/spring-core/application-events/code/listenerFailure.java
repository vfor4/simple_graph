@Service
class SignupService {
    @Transactional
    void register(User user) {
        users.save(user);
        events.publishEvent(new UserRegistered(user.id()));   // synchronous call
    }
}

@Component
class WelcomeMail {
    @EventListener
    void send(UserRegistered event) {
        mailClient.send(...);   // throws MailServerDownException
    }
}
// The listener runs in the publisher's thread and transaction:
// the exception comes out of publishEvent(), out of register(),
// and the user's registration is ROLLED BACK because a mail failed.

// Fix: @TransactionalEventListener (after commit), and/or @Async,
// and handle failures (retry, outbox) inside the listener.
