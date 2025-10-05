
// (parameter1, ...., paratern)
// (name, age, dob)
function sayMyName(name: string) {
    console.log("your name is", name)
}

export default function FeaturePage() {
    // sayMyName("Makara")
    // sayMyName(arg1, arg2,...., arg-n)
    sayMyName("Makara")

    console.log("Hello from server")

    return (
        <div>
            <h1>My Title</h1>
        </div>
    );
}
