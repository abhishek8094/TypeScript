var emp:string[] = ["John", "Doe", "Jane"];
var empData: readonly[string, number, boolean] = ["John", 30, true];

empData.push("Doe"); // Error: Property 'push' does not exist on type 'readonly [string, number, boolean]'.