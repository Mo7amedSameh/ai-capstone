# AI Workflow Comparison

## Overview

This assignment compared two different AI-assisted development workflows by implementing the same settings form twice. The first implementation used a vague prompt with almost no requirements, while the second used a detailed prompt with clear constraints, verification steps, and testing requirements.

## Round One (Vague Prompt)

The prompt was simply "Build a settings form."

Claude generated a working HTML/CSS/JavaScript settings page with a clean interface and local storage support. However, it made several assumptions because the requirements were unclear. It did not use React, React Hook Form, or Zod. It also did not include automated tests or accessibility improvements beyond basic HTML.

Reviewing this version required significant manual effort because I had to verify whether it met the project requirements.

## Round Two (Precise Prompt)

The second prompt specified the technology stack, validation library, accessibility requirements, testing requirements, and a verification process before completion.

This version produced a much higher-quality implementation using React, React Hook Form, and Zod. It included validation messages, disabled the submit button until the form was valid, reusable components, and automated tests. Claude also summarized what it verified after completing the implementation.

## AI Mistake I Found

During the first implementation, Claude assumed that plain HTML, CSS, and JavaScript were acceptable instead of using React. It also omitted tests and stronger validation because those requirements were not explicitly stated.

## Comparison

The vague prompt was initially faster but required much more review and manual checking. The precise prompt took longer to generate but required significantly less manual correction because the expected behavior was clearly defined.

This exercise showed that high-quality prompts, explicit constraints, and verification steps produce more reliable AI-assisted software development.