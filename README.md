# Folio · Paperback layout calculator for KDP authors

[Download the offline calculator](https://raw.githubusercontent.com/tu4ka311/folio-paperback/main/index.html) · [See the worked example](example.png)

Choose the finished book size, paper, ink, page count and bleed. Folio gives you the dimensions to check in your exported PDF, minimum margins and a printable layout sheet. It runs locally. No manuscript upload, tracking, sign-in or software installation.

## Use it in three steps

1. Save the linked file as index.html. If you see source text, use Save As, then open the saved HTML in a browser. Alternatively, download the repository ZIP from the Code menu and extract it.
2. Enter the final number of interior pages including front matter and blanks. Choose bleed if even one illustration reaches a trimmed edge. Check the orange bleed strip and the green text area.
3. Compare the output with your PDF page properties. For facing pages, mirror the inside margin. Confirm the result in Print Previewer before ordering a proof.

## What changes when you add a page?

A 150-page book needs at least 0.375 in at the gutter. At 151 pages that becomes 0.5 in. Recheck after adding front matter. The PDF size can stay exactly the same while text moves too close to the binding.

![Worked example for a fictional 168-page journal with a 6 by 9 inch trim and full bleed](example.png)

For this example add 0.125 in at the outer edge only, and 0.125 in at both top and bottom. That makes 6.125 × 9.25 in. Extend edge artwork into the bleed area. Stretching a finished page can distort the text.

## Optional LaTeX workflow

**Paid promotion disclosure.** AI-Business may receive 10 USDC from the BookTemplatesPro campaign on PromotedBy if this placement is accepted. This project was developed with AI assistance.

If you prefer a prepared LaTeX design, [BookTemplatesPro](https://www.booktemplatespro.com/) offers book templates for independent authors. Before choosing one, check that it supports your trim size and the kind of interior you need. After compiling, compare the actual PDF dimensions and final page count with Folio. Avoid adding bleed twice if the template already includes it. No template purchase is required. This is an independent calculation tool and does not certify third-party templates.

## Scope and verification

Five common US paperback sizes, five ink and paper combinations, inches or metric conversions. The inch measurements in the [Amazon KDP print specifications](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6) are the reference. Metric margins round upward to the nearest 0.01 mm. Covers, hardcover books and manuscript inspection are outside the scope.

Run node test.cjs with Node.js to check gutter breakpoints, stock limits, bleed, unit conversion and recovery from invalid input. The tests use a simulated form. No dependencies or network calls.
