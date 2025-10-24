---
theme: default
colorSchema: light
layout: intro
title: JSON got a secret weapon & A Schema
author: Indermohan Singh
highlighter: shiki
transition: fade-out
themeConfig:
  eventLogo: '/zurichjs_icon.png'
  eventUrl: 'https://zurichjs.com/events/pro-zurichjs-meetup-9'
  twitter: '@imsinghk7'
  twitterUrl: 'https://twitter.com/imsinghk7'
---

# JSON got a secret weapon<div v-click class="font-bold">Schema</div>

---
layout: image
image: '/problem.gif'
backgroundSize: contain
---

<!-- <img src="/problem.gif" /> -->

---
layout: center
---

# JavaScript is <span v-click>powerful</span><span v-click>, flexible</span><span v-click>, and easy to mess-up</span>

````md magic-move

```js
function add(a, b) {
  return a + b;
}
```
```js
function add(a, b) {
  return a + b;
}

add(10, "20"); // 1020
add(10, 30); // 40
```
````

---

# Our attempts to fix ambiguity

## Manual validation

````md magic-move
```js {all}
function add(a, b) {
  return a + b;
}

add(a, b);
```

```js {2-4}
function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Both arguments must be numbers");
  }
  return a + b;
}

add(a, b);
```
````

---

# Our Attempts to fix ambiguity

## Using a type-checking system (TypeScript)

````md magic-move

```ts
function add(a, b) {
  return a + b;
}

add(10, "20");
```
```ts
function add(a: number, b: number): number {
  return a + b;
}

add(10, "20");
// TypeScript Error: Argument of type 'string' is not assignable to parameter of type 'number'
```
````

---
layout: center
---

# JSON is similar

## Powerful, flexible and easy to mess-up

---
layout: two-cols-header
---

## Example

::left::

<div v-click>

```ts
{
  "firstname": "John"
  "lastname": "Doe"
}
```

</div>

<div v-click>

<img src="/public/bills-ugh.gif"/>

</div>

::right::

<div v-click>
```ts
{
  "firstName": "John"
  "lastName": "Doe"
}
```

</div>

<style>
.two-cols-header {
  column-gap: 20px; /* Adjust the gap size as needed */
}
</style>
---
layout: fact
---

# Your JSON won't be used in isolation

---
layout: center
class: text-center
---

<div class="flex flex-col items-center gap-8">
  <div class="flex items-center justify-center gap-10 text-3xl sm:text-4xl font-semibold">
    <div v-click="0" class="px-6 py-4 rounded-2xl bg-slate-100 text-slate-900 shadow-lg border border-slate-200">
      Source System
    </div>
    <div v-click="1" class="text-6xl">
      <span class="gradient-arrow">➜</span>
    </div>
    <div v-click="2" class="px-6 py-4 rounded-2xl bg-emerald-50 text-emerald-900 shadow-lg border border-emerald-200">
      Destination System
    </div>
  </div>
</div>

<style>
.gradient-arrow {
  display: inline-block;
  background: linear-gradient(90deg, #38bdf8, #22d3ee, #34d399);
  -webkit-background-clip: text;
  color: transparent;
}
</style>

---
layout: center
class: text-center
---

<div class="flex flex-col items-center gap-8 w-full max-w-5xl mx-auto">
  <div class="flex flex-wrap md:flex-nowrap items-start justify-center gap-8">
      <div v-click="0" class="flex-1 min-w-[240px] px-6 py-4 rounded-2xl bg-sky-50 text-slate-900 shadow-xl border border-sky-100">
        <div class="text-xs uppercase tracking-[0.2em] text-sky-500 mb-3">Frontend sends</div>
        <pre class="text-left text-sm leading-relaxed"><code class="language-json">{
  "firstName": "John",
  "lastName": "Doe"
}</code></pre>
    </div>
    <div v-click="1" class="text-6xl md:text-7xl flex items-center justify-center">
      <span class="gradient-arrow">➜</span>
    </div>
      <div v-click="2" class="flex-1 min-w-[240px] px-6 py-4 rounded-2xl bg-sky-50 text-slate-900 shadow-xl border border-sky-100">
        <div class="text-xs uppercase tracking-[0.2em] text-sky-500 mb-3">Backend expects</div>
        <pre class="text-left text-sm leading-relaxed"><code class="language-json">{
  "firstname": "John",
  "lastname": "Doe"
}</code></pre>
    </div>
  </div>
  <div v-click="2" class="text-base text-slate-500 text-center max-w-2xl">
    Without a shared schema, integration breaks.
  </div>
</div>

---
layout: center
class: text-center
---

# There is implied schema dictated by destination

---
layout: center
class: text-center
---

# This is where JSON schema can help

## Demo Time


---

# Benefits

<div class="grid grid-cols-1 gap-6 mt-8">

<div v-click>

### 📋 Version controlled JSON structure

Define and track your JSON structure over time

</div>

<div v-click>

### 🔄 Easy conversion between formats

Create converters from one schema to another

</div>

<div v-click>

### ✅ Built-in validation libraries

Many libraries support JSON Schema validation out of the box

</div>

<div v-click>

### 💡 IDE autocompletion and validation

Get instant feedback while writing JSON

</div>

</div>

---
layout: center
---

# Q & A

---
layout: image-right
image: '/profile.jpg'
---

# Indermohan Singh

Lead Developer Advocate @ <logos-dynatrace class="inline-block" />

- 🇮🇳 From India → 🇦🇹 Based in Austria
- Say hi at <a href="https://www.linkedin.com/in/indermohan-singh">@indermohan-singh</a>
- Personal website <a href="https://inders.in">inders.in</a>
- Twitter <a href="https://twitter.com/imsinghk7">@imsinghk7</a>
