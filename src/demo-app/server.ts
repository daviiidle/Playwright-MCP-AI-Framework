import http from 'node:http';

const port = Number(process.env.DEMO_APP_PORT ?? 4173);

const html = String.raw`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Playwright MCP AI Demo</title>
    <style>
      :root {
        color-scheme: light;
        font-family: Arial, Helvetica, sans-serif;
        background: #f6f7fb;
        color: #111827;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
      }

      main {
        width: min(760px, calc(100vw - 32px));
        display: grid;
        gap: 20px;
      }

      section {
        background: #ffffff;
        border: 1px solid #d9dde7;
        border-radius: 8px;
        padding: 24px;
        box-shadow: 0 12px 34px rgba(17, 24, 39, 0.08);
      }

      h1 {
        margin: 0 0 8px;
        font-size: 32px;
        line-height: 1.1;
      }

      p {
        margin: 0;
        color: #4b5563;
      }

      form {
        display: grid;
        gap: 14px;
        margin-top: 20px;
      }

      label {
        display: grid;
        gap: 6px;
        font-weight: 700;
      }

      input,
      select,
      button {
        min-height: 42px;
        border-radius: 6px;
        font: inherit;
      }

      input,
      select {
        border: 1px solid #aeb6c6;
        padding: 0 12px;
      }

      button {
        border: 0;
        background: #0f766e;
        color: #ffffff;
        font-weight: 700;
        cursor: pointer;
      }

      #result {
        min-height: 44px;
        border: 1px dashed #94a3b8;
        border-radius: 6px;
        padding: 12px;
        background: #f8fafc;
      }
    </style>
  </head>
  <body>
    <main>
      <section>
        <h1>Playwright MCP AI Framework</h1>
        <p>Stable demo journey for AI exploration and deterministic CI automation.</p>
        <form id="quality-form">
          <label>
            Tester name
            <input id="tester-name" name="testerName" autocomplete="off" placeholder="David" required />
          </label>
          <label>
            Automation focus
            <select id="automation-focus" name="automationFocus">
              <option>Accessibility snapshot</option>
              <option>Regression testing</option>
              <option>AI-assisted authoring</option>
            </select>
          </label>
          <button type="submit">Generate summary</button>
        </form>
      </section>
      <section aria-label="Generated summary">
        <h2>Run output</h2>
        <div id="result" role="status" aria-live="polite">Waiting for automation input.</div>
      </section>
    </main>
    <script>
      const form = document.querySelector('#quality-form');
      const result = document.querySelector('#result');

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const name = data.get('testerName');
        const focus = data.get('automationFocus');
        result.textContent = name + ' generated a Playwright MCP scenario for ' + focus + '.';
      });
    </script>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  response.end(html);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo app listening on http://127.0.0.1:${port}`);
});
