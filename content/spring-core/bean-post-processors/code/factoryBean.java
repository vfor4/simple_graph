// A FactoryBean is a bean that MAKES another bean
public class SftpClientFactoryBean implements FactoryBean<SftpClient> {
    private String host;
    public void setHost(String host) { this.host = host; }

    @Override public SftpClient getObject() {   // the object others get injected
        SftpClient client = new SftpClient(host);
        client.connect();
        return client;
    }
    @Override public Class<?> getObjectType() { return SftpClient.class; }
    // isSingleton() defaults to true: getObject() is called once
}

@Bean
SftpClientFactoryBean sftpClient() { ... }

context.getBean("sftpClient");    // the SftpClient (the product)
context.getBean("&sftpClient");   // the SftpClientFactoryBean itself

// Spring ships many: for example LocalContainerEntityManagerFactoryBean (JPA)
