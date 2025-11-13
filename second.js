function onlyCharacters(str) {
    // Return "invalid" when input is not a string
    if (typeof str !== 'string') return "invalid";

    const upperCase = []
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " ") {
            upperCase.push(str[i].toUpperCase());
        }
        else if(typeof str[i] !== 'string'){
            return "invalid";
        }
    }
    return upperCase.join("");
}
const result = onlyCharacters(["hack", "me"]);
const result1 = onlyCharacters("  h e llo wor   ld"    );

const result2 = onlyCharacters(" Cy   bar- At  tac k  "    );
const result3 = onlyCharacters("Serv er : : Do wn" );
const result4 = onlyCharacters(true   );
// console.log(result, result1 , result2); // Output: "HELLOWORLD"