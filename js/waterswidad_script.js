"use strict";

/*
   Know Widad Waters

   Author:   Widad Waters
   Date:     December 18, 2026

   Filename: waterswidad_script.js

   Small scripts that add interactivity to every page:
     - marks the page as JavaScript enabled
     - opens and closes the phone menu (navicon)
     - writes the current year in the footer
     - fades sections in as they scroll into view
     - switches the tabs on the About Me page
     - shows and hides the dog photos
     - shows a thank you message after the contact form is submitted
*/

document.documentElement.classList.add("js");

window.addEventListener("DOMContentLoaded", function () {

   /* Phone menu: the navicon button opens and closes the menu */
   var navicon = document.getElementById("navicon");
   var menu = document.querySelector("nav#mainnav ul");
   if (navicon && menu) {
      navicon.addEventListener("click", function () {
         var isOpen = menu.classList.toggle("open");
         navicon.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
   }

   /* Header gets a deeper shadow once the page is scrolled */
   var header = document.getElementById("siteheader");
   if (header) {
      var onScroll = function () {
         header.classList.toggle("scrolled", window.scrollY > 8);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
   }

   /* Current year in the footer copyright */
   var years = document.querySelectorAll(".year");
   for (var i = 0; i < years.length; i++) {
      years[i].textContent = new Date().getFullYear();
   }

   /* Fade sections in as they scroll into view */
   var reveals = document.querySelectorAll(".reveal");
   if ("IntersectionObserver" in window) {
      var watcher = new IntersectionObserver(function (entries) {
         entries.forEach(function (entry) {
            if (entry.isIntersecting) {
               entry.target.classList.add("visible");
               watcher.unobserve(entry.target);
            }
         });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { watcher.observe(el); });
   } else {
      reveals.forEach(function (el) { el.classList.add("visible"); });
   }

   /* Tabs on the About Me page */
   var tabs = document.querySelectorAll('[role="tab"]');
   function showTab(tab) {
      tabs.forEach(function (t) {
         var selected = (t === tab);
         t.setAttribute("aria-selected", selected ? "true" : "false");
         t.tabIndex = selected ? 0 : -1;
         document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
      });
   }
   tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { showTab(tab); });
      /* Left and right arrow keys move between tabs */
      tab.addEventListener("keydown", function (e) {
         var next = null;
         if (e.key === "ArrowRight") { next = tabs[(index + 1) % tabs.length]; }
         if (e.key === "ArrowLeft") { next = tabs[(index - 1 + tabs.length) % tabs.length]; }
         if (next) { next.focus(); showTab(next); }
      });
   });
   if (tabs.length) {
      showTab(tabs[0]);
   }

   /* "See their cute faces" button shows or hides the dog photos */
   var dogButtons = document.querySelectorAll("[data-dogs]");
   var dogPhotos = document.getElementById("dogphotos");
   function setDogs(show) {
      if (!dogPhotos) { return; }
      dogPhotos.hidden = !show;
      dogButtons.forEach(function (b) {
         b.setAttribute("aria-expanded", show ? "true" : "false");
         b.textContent = show ? "Hide their cute faces" : "See their cute faces";
      });
   }
   dogButtons.forEach(function (b) {
      b.addEventListener("click", function () { setDogs(dogPhotos.hidden); });
   });

   /* Coming from the home page teaser (about.html#dogs):
      open the My Dogs tab and show the photos right away */
   if (location.hash === "#dogs" && document.getElementById("tab-dogs")) {
      showTab(document.getElementById("tab-dogs"));
      setDogs(true);
   }

   /* Contact form: open the visitor's email app with the message filled in,
      then show a thank you message. The address comes from the Email link
      under Contact details, so it only needs to be changed in one place. */
   var form = document.getElementById("contactform");
   var thanks = document.getElementById("thanks");
   var myEmail = document.getElementById("myemail");
   if (form && thanks && myEmail) {
      form.addEventListener("submit", function (e) {
         e.preventDefault();
         if (!form.checkValidity()) {
            form.reportValidity();
            return;
         }
         var fullName = form.elements["visitor_name"].value.trim();
         var fromEmail = form.elements["visitor_email"].value.trim();
         var reason = form.elements["reason"];
         var topic = reason.options[reason.selectedIndex].text;
         var body = form.elements["message"].value.trim() +
            "\n\nFrom: " + fullName + "\nEmail: " + fromEmail;
         var address = myEmail.getAttribute("href").replace("mailto:", "");
         window.location.href = "mailto:" + address +
            "?subject=" + encodeURIComponent("Website message: " + topic) +
            "&body=" + encodeURIComponent(body);

         var name = fullName.split(" ")[0];
         document.getElementById("thanksname").textContent = name;
         form.hidden = true;
         thanks.hidden = false;
         thanks.focus();
      });
   }
});
