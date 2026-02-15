function polishEmail(){

    let input = document.getElementById("inputEmail").value.trim();
    let tone = document.getElementById("tone").value;
    let outputBox = document.getElementById("outputEmail");
    if(input === ""){
        alert("Please enter an email first.");
        return;
    }
    let correctedText = correctGrammar(input)
    let finalText = capitalizeFirst(correctedText);
    let bodyText = "";

    if(tone === "professional"){
        bodyText = "I would like to inform you that " + finalText + ".";
    }
    else if(tone === "friendly"){
        bodyText = "Just wanted to let you know that " + finalText + ".";
    }
    else if(tone === "formal"){
        bodyText = "This is to formally inform you that " + finalText + ".";
    }
let polishedEmail = `Dear Sir/Madam,

I hope you are doing well.

${bodyText}

Thank you for your understanding.

Best regards,
[Your Name]`;

    outputBox.value = polishedEmail;

}
function capitalizeFirst(text){

    if(text.length === 0){
        return text;
    }

    return text.charAt(0).toUpperCase() + text.slice(1);

}
function copyEmail(){

    let output = document.getElementById("outputEmail").value;

    if(output === ""){
        alert("No email to copy.");
        return;
    }

    navigator.clipboard.writeText(output)
    .then(function(){
        alert("✅ Email copied successfully!");
    })
    .catch(function(){
        alert("Copy failed.");
    });

}
function clearEmail(){

    document.getElementById("inputEmail").value = "";
    document.getElementById("outputEmail").value = "";

}
function correctGrammar(text){

    let corrections = {

        "hi": "Hi",
        "im": "I am",
        "i'm": "I am",
        "tomorow": "tomorrow",
        "tmrw": "tomorrow",
        "u": "you",
        "thx": "thank you",
        "pls": "please",
        "plz": "please",
        "cant": "cannot",
        "dont": "do not",
        "won't": "will not",
        "officee": "office"

    };

    let words = text.split(" ");

    for(let i = 0; i < words.length; i++){

        let lowerWord = words[i].toLowerCase();

        if(corrections[lowerWord]){
            words[i] = corrections[lowerWord];
        }

    }

    return words.join(" ");
}