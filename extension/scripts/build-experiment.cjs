const fs = require('node:fs')

// Keep a single questionnaire and scoring rule, while shipping no inline code in the webview.
const source = fs.readFileSync('../docs/research/return-card-pilot.html', 'utf8')
const css = source.match(/<style>([\s\S]+?)<\/style>/)[1]
const js = source.match(/<script>([\s\S]+?)<\/script>/)[1]
const body = source.match(/<main>[\s\S]+?<\/main>/)[0]
  .replace(/<footer>[\s\S]+?<\/footer>/, '<footer>이 VS Code 프로필에만 저장됩니다. 카드와 브라우저 기록은 별도로 유지됩니다.</footer>')
fs.mkdirSync('out/experiment', { recursive: true })
fs.writeFileSync('out/experiment/form.html', body)
fs.writeFileSync('out/experiment/form.css', css)
fs.writeFileSync('out/experiment/form.js', js)
