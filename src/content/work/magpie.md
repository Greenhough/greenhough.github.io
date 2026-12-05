---
title: "Magpie: A Swipe File for My Mac"
spine: "Magpie: Swipe File"
slug: "magpie"
eyebrow: "Build"
tags: ["Claude Code", "Swift"]
date: 2026-11-29
description: "A native Mac swipe file for links, screenshots, GIFs and video, built with Claude Code. Paste, drag or snap things in, then sort them with boards and tags."
summary: "A swipe file app for my Mac that keeps links, screenshots and GIFs in one place I can sort."
dek: "Everything I want to steal from later, in one place I can actually sort."
theme: "Built for Myself"
cover: "../../assets/covers/magpie.png"
---
<figure class="cs-fig narrow logo" style="max-width:180px;">
  <img src="/assets/magpie-icon.png" alt="The Magpie app icon: a smug black and white magpie holding a small saved card in its beak, on a teal rounded square" width="1024" height="1024">
</figure>

<section class="cs-sec">
  <h2 class="cs-title"><span class="num">01</span>Why I built it</h2>
  <p>A swipe file is a collection of work you like and want to borrow from later. Landing pages, ads, headlines, or a nice loading animation.</p>
  <p>I wanted one place for all of it and the ability to sort through it later.</p>
  <p>So I asked Claude Code to vibe code one for me.</p>
</section>

<section class="cs-sec">
  <h2 class="cs-title"><span class="num">02</span>What I built</h2>
  <p>Magpie is a native Mac app. It sits in the Dock, with a small magpie in the menu bar, and everything I save lands on one masonry board. There are four ways to get things in:</p>
  <ul>
    <li><b>Paste.</b> ⌘V adds a screenshot, image, file, link or text to whatever board I'm looking at.</li>
    <li><b>Drag and drop.</b> Files, images, GIFs and videos from Finder or the browser. GIFs and videos play inside the app.</li>
    <li><b>Snap.</b> ⌃⌥S from any app lets me drag across part of the screen, and the snap goes straight to the Inbox.</li>
    <li><b>Bookmarklet.</b> One click saves the page I'm on, plus any text I've highlighted.</li>
  </ul>
  <p>When I paste a link, Magpie fetches the page title, description and share image for me. If the page has no share image, it takes a screenshot of the page instead.</p>
</section>

<figure class="cs-fig">
  <video src="/assets/magpie-collect.mp4" aria-label="Magpie starting from an empty board: an image is pasted with Command V, more images are dragged in, then a batch of links is pasted and their preview images appear" width="1000" height="640" autoplay loop muted playsinline preload="metadata"></video>
  <figcaption>Paste an image, drag in a few more, then paste a batch of links</figcaption>
</figure>

<section class="cs-sec">
  <p>Everything new starts in the Inbox. From there I drag cards onto boards (Landing Pages, Ads &amp; Copy, Motion) or onto a tag. Clicking a card opens a details panel, where I can write a note about why I saved it. Search covers titles, notes, tags and links.</p>
</section>

<figure class="cs-fig">
  <video src="/assets/magpie-sort.mp4" aria-label="Sorting in Magpie: clicking the Landing Pages board, opening a card's details panel with its tags and a note, then filtering by the gradient tag" width="1000" height="640" autoplay loop muted playsinline preload="metadata"></video>
  <figcaption>A board, the details panel, then everything tagged "gradient"</figcaption>
</figure>

<section class="cs-sec">
  <h2 class="cs-title"><span class="num">03</span>How it works</h2>
  <p>Claude's questions came in two rounds. Where should it live? (A native Mac app.) How will things get in? (Paste, drag, links, the browser, video and GIFs.) How will I sort it? (Boards, tags and notes on each item.) Then the follow-ups: should it sit in the Dock or the menu bar (both), do I want a hotkey to snap the screen (yes), and where should the files live (a Swipe File folder in my Documents). That might change in the future based on storage limitations. I also got to name it.</p>
  <p>Like Quibble, it's native Swift that I didn't write a line of.</p>
  <p>The library itself is a plain folder. The original files sit in a media folder next to one index file, and deleting something sends its files to the Trash. If I ever stop using Magpie, my swipe file is still a folder of files I can open.</p>
  <p>Once it worked, I asked Claude for three brand concepts. I shared several images for inspiration and picked the smug looking magpie. The magpie in the app is smug by default, changes to delighted when something saves, and looks startled when a board is empty.</p>
</section>

<figure class="cs-fig narrow">
  <img src="/assets/magpie-moods.png" alt="The Magpie mascot in its three moods: smug with a card in its beak, delighted with a closed happy eye and sparkles, and startled with a wide eye and no card" width="1440" height="560" loading="lazy">
  <figcaption>Smug, delighted, startled</figcaption>
</figure>

<section class="cs-sec">
  <h2 class="cs-title"><span class="num">04</span>What broke &amp; what I learned</h2>
  <p>The first bug I hit showed up when I dragged an image onto a new board. Instead of moving, macOS popped up a dialog saying there was no application set to open the URL. Magpie had been labelling dragged cards with an internal address, macOS read that as a web link, and the board saved it as a new link card. Then it tried to open it. The fix was giving dragged cards their own private type and only saving http and https links as links.</p>
  <p>The main lesson I'm taking to the next build is getting Claude to do more user testing. I'd love to see Claude catch an obvious error like this one in the future. For that to happen, I either need to build an agent to review the app or include it in my prompt.</p>
</section>
