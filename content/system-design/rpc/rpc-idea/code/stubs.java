// Sketch of what generated stubs do for one call (simplified, not a real library).
interface Calculator { int add(int a, int b); }

// Client stub: looks like a local Calculator, really talks to the network
class CalculatorStub implements Calculator {
    public int add(int a, int b) {
        byte[] request = encodeCall("add", a, b);  // marshal the call to bytes
        byte[] reply = network.send(request);      // send, then wait for the reply
        return decodeInt(reply);                   // unmarshal the result
    }
}

// Server stub: turns bytes back into a call on the real object
class CalculatorServerStub {
    byte[] handle(byte[] request) {
        Call call = decodeCall(request);           // unmarshal: "add", 2, 3
        int result = impl.add(call.a(), call.b()); // the real method runs here
        return encodeInt(result);                  // marshal the result
    }
}

// Your code: the same line as a local call
int sum = calc.add(2, 3);                          // 5
