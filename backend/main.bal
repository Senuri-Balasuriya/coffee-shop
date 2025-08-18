import ballerina/http;

listener http:Listener backendListener = new (9090);

service / on backendListener {

    // Simple GET endpoint
    resource function get hello() returns string {
        return "Hello from Coffee Shop Backend 👋";
    }
}
