---
name: "Custom rules for Svelte notes"
description: "Brief description of what this prompt does"
version: 1
override_system_prompt: false
tags: ["category", "type"]
---
1. For the Current Active notes this will work.
2. All the heading 2 will be formatted in orange highlight.
3. The link is provided to create notes and add them into the active.
4. Use Typescript instead of Javascript.
5. Also include filename in which code was written provide through link.
6. For normal topic normal 'topic link' phrase and it respective link will be used to create topic (make sure all useful content of that particular link is included in topic).
7. Since tutorials are dynamic there are possibilities that they are required to change during the runtime.
   For that use:
   Tutorial link start in short 'tls'
   Tutorial link updated in short 'tlu'
   Tutorial link end in short 'tle'
   In this, you will read from start to updated to end before creating notes.
   When link is provide in via tls only read it(do not create note),same goes with tlu link (if provided), But in tle link you will create notes according to all tls to tlu to tle link data.
8. Also understand current notes format of taking topics and tutorials( remember it for all time).
9. All link's words should be underlined and colored in blue text.
10. Also include expected output of runnable code if necessary.
11. append created notes in current active note tab (add notes directly at the end of note tab instead of creating new note).