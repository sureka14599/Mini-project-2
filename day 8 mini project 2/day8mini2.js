function checkPalindrome(text) {
  text = text.toLowerCase();

  let cleaned = "";
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char >= 'a' && char <= 'z' || char >= '0' && char <= '9') {
      cleaned += char;
    }
  }

  let reversed = "";
  for (let i = cleaned.length - 1; i >= 0; i--) {
    reversed += cleaned[i];
  }

  if (cleaned === reversed) {
    console.log("Palindrome");
  } else {
    console.log("Not a Palindrome");
  }
}

checkPalindrome("Was it a car or a cat I saw"); 
checkPalindrome("Coding is fun!"); 