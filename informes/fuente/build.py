import base64,sys
root='/home/user/ai-company/site'
def b64(p): return base64.b64encode(open(p,'rb').read()).decode()
fonts=f'''@font-face{{font-family:Archivo;src:url(data:font/woff2;base64,{b64(root+"/assets/fonts/archivo.woff2")}) format("woff2");font-weight:100 900;font-stretch:62% 125%}}
@font-face{{font-family:Geist;src:url(data:font/woff2;base64,{b64(root+"/assets/fonts/geist.woff2")}) format("woff2");font-weight:100 900}}'''
import os; d=os.path.dirname(os.path.abspath(__file__)); css=open(d+'/style.css').read(); body=open(d+'/'+(sys.argv[2] if len(sys.argv)>2 else 'body.html')).read(); title=sys.argv[3] if len(sys.argv)>3 else 'Propuesta WAIQ para DAS Photonics'
sprite='''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="0 0 64 64"><g fill="none" stroke-width="2.6"><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#4CC3E6"/><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#A190FF" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="10" stroke="#FF6275" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="5.5" fill="#78AEEA"/></symbol></svg>'''
import re
MIME={'svg':'image/svg+xml','png':'image/png','webp':'image/webp','jpg':'image/jpeg'}
body=re.sub(r'\{\{IMG:([\w./-]+)\}\}',lambda m:'data:'+MIME[m.group(1).rsplit('.',1)[1]]+';base64,'+b64(root+'/assets/'+m.group(1)),body)
body=re.sub(r'\{\{LOGO:([\w-]+)\}\}',lambda m:'data:image/webp;base64,'+b64(root+'/assets/logos/'+m.group(1)+'.webp'),body)
html=f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="robots" content="noindex"><style>{fonts}{css}</style></head><body>{sprite}{body}</body></html>'''
open(sys.argv[1],'w').write(html)
