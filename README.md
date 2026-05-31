
# 🔥 Daga - The Hinglish Programming Language

**Daga** is a conversational, Hinglish-based programming language built for the modern Indian youth. Born out of the frustration of typing brackets, semicolons, and strict syntax on mobile keyboards, Daga lets you write code exactly how you speak with your friends.

No `;`, no `{}`, no `()`. Just pure, unfiltered vibe coding. 

---

## ✨ Features

- **Conversational Syntax:** Write code in Hinglish using keywords like `bol`, `agar`, `warna`, and `hai`.
- **Zero Punctuation:** Forget semicolons and brackets. We even replaced `=` with the word `hai`!
- **Smart Variable Swapping:** Use the `,` comma trigger to seamlessly inject variables into sentences.
- **Built-in Web IDE:** A premium, glassmorphism-styled code editor right in your browser.
- **Customizable Themes:** Full control over syntax highlighting colors and editor backgrounds.
- **Mobile-First Design:** Quick-type toolbars and touch-friendly floating menus designed for phones.
- **Import & Export:** Save your `.daga` files locally or import them directly into the IDE.

---

## 🚀 Getting Started

### Running the IDE
1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/daga-lang.git
   ```
2. Open `index.html` in any modern web browser (Chrome, Brave, Safari, etc.).
3. That's it! No servers, no installations, no internet required after the first load.

### Deploying on Vercel / Netlify
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/) and import your GitHub repository.
3. Click **Deploy**. Your Daga IDE is now live on the internet!

---

## 📖 Language Documentation

### 1. Comments (Notes for yourself)
Start a line with `yaar` to leave a note. The computer will completely ignore this line. It's great for explaining your code.

```daga
yaar ye code sirf dikhane ke liye hai
yaar niche wala code important hai
```

### 2. Variables (Storing Data)
You can create variables using the `hai` keyword (The Daga Way™) or the traditional `=` sign (for muscle memory). Daga is smart enough to understand both!

```daga
name Daga hai
age 16 hai
score = 100
```

#### Data Types & Casting
Daga automatically detects numbers and text, but you can force types using prefixes:
- **Integer:** `integer 5.5 hai` (Becomes `5`)
- **Float:** `float 10 hai` (Becomes `10.0`)
- **Boolean (True):** `is_bacha sach hai`
- **Boolean (False):** `is_bacha galat hai`

### 3. Output (Printing to the screen)
Use `bol` to print something to the terminal. 

**The Comma Trigger (`,`) :** 
If you want to print a variable's value inside a sentence, just put a comma `,` right before the variable name (without any space). If you don't put a comma, Daga will just print the word itself!

```daga
name Daga hai
age 16 hai

bol Hello bhai!          # Output: Hello bhai!
bol Mera naam hai ,name  # Output: Mera naam hai Daga
bol Mera age hai ,age    # Output: Mera age hai 16
bol Mera name hai name   # Output: Mera name hai name (No comma, no swap!)
```

### 4. Input (Taking user input)
Use `pucho` to ask the user for input. You can provide a prompt message using `=`.

```daga
pucho naam = Tera naam kya hai bhai?
bol Hello ,naam
```

### 5. Conditionals (If / Else)
Make decisions using `agar` (if), `to` (then), `warna` (else), and `bas` (end block). 
*Note: Always indent the code inside the blocks with 2 spaces!*

```daga
age 18 hai

agar age > 17 to
  bol Bhai tu bada ho gaya hai
warna
  bol Abhi to baccha hai tu
bas
```

**Supported Logic Operators:**
- Greater than: `>`
- Less than: `<`
- Equal to: `==`
- Not equal: `!=`

### 6. Math Operations
You can do basic math directly when assigning variables.

```daga
price 50 hai
tax 10 hai
total price + tax hai
bol Total bill hai ,total
```

### 7. Case Insensitivity
Daga is chill. Whether you type `bol`, `Bol`, or `BOL`, it will work perfectly. 

```daga
Name Tejas hai
BOL Hello ,Name
```

---

## 💻 The IDE Guide

The Daga Web IDE is packed with features to make mobile and desktop coding seamless.

### Top-Right Floating Capsules
- **Run ▶:** Executes your Daga code and opens the terminal output.
- **☰ (Menu):** Click to spring open the action menu.
  - 📋 **Copy:** Copy all code to clipboard.
  - 📄 **Paste:** Paste from clipboard to editor.
  - 🗑️ **Clear:** Wipe the editor clean.
  - 💾 **Export:** Download your code as a `.daga` file.
  - 📂 **Import:** Upload a `.daga` file into the editor.

### Quick-Type Toolbar
Located at the bottom of the screen. Tap keywords like `bol`, `agar`, `hai`, `sach`, `pucho`, etc., to instantly insert them at your cursor position without typing!

### Theme Engine (⚙️)
Click the gear icon to open the Theme Customizer. You can change:
- Editor background color
- Function colors (`bol`, `pucho`)
- Logic colors (`agar`, `warna`)
- Keyword colors (`hai`)
- Comment colors (`yaar`)

*Your themes and code auto-save to your browser's local storage, so you never lose your progress!*

### First-Time Tutorial
When you open the IDE for the very first time, a step-by-step interactive tutorial walks you through how to code in Daga and how to use the IDE buttons. (Don't worry, it only shows once!)

---

## 🛠️ Tech Stack

- **Language Engine:** Vanilla JavaScript (Zero dependencies, instant execution)
- **UI/UX:** Hand-crafted CSS (Glassmorphism, Spring Animations, Native Color Pickers)
- **Fonts:** System-native monospace & sans-serif fonts for zero-load-time rendering

---

## 🤝 Contributing

Daga is an open-source vibe. If you have ideas for new Hinglish keywords, math functions, or IDE features:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Added amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Made with 💙 and Hinglish vibes.**
```
