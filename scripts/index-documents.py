from pathlib import Path
import hashlib,json,re,zipfile,xml.etree.ElementTree as ET
import fitz

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/'public/documents/originals'
TEXT=ROOT/'public/documents/text'
TEXT.mkdir(parents=True,exist_ok=True)
editionFile=ROOT/'public/data/document-editions.json'
editions=json.loads(editionFile.read_text(encoding='utf-8')).get('editions',{}) if editionFile.exists() else {}
chunkFile=ROOT/'public/data/document-chunks.jsonl'
previous={};legacyPrevious={}
if chunkFile.exists():
    for line in chunkFile.read_text(encoding='utf-8').splitlines():
        if line.strip():
            item=json.loads(line)
            identity=(item['sourceSha256'],item['locator'],item['text'])
            aliases=[item['id'],*item.get('legacyIds',[])]
            if 'offset' in item:previous[(*identity,item['offset'])]=aliases
            else:legacyPrevious.setdefault(identity,[]).extend(aliases)
topics=[('Training and learning',['teacher','training','children','genesis']),('Community and participation',['c-hour','joyful','protopian','vuvale','unga']),('Compute and sovereignty',['missing','fair go','eggs','sovereign','superintelligence']),('Local services and resilience',['disaster','tourism','escape','whole_of_life','sensorium'])]
docs=[];chunks=[]
for p in sorted(SOURCE.iterdir(),key=lambda x:x.name.lower()):
    if p.suffix.lower() not in ['.pdf','.docx']:continue
    digest=hashlib.sha256(p.read_bytes()).hexdigest();key='DOC-'+digest[:12]
    title=re.sub(r'[_]+',' ',p.stem);meta={};parts=[];pages=None
    if p.suffix.lower()=='.pdf':
        pdf=fitz.open(p);pages=len(pdf);meta={k:v for k,v in (pdf.metadata or {}).items() if k in ['title','author','creationDate','modDate'] and v}
        parts=[{'locator':f'Page {i+1}','text':page.get_text()} for i,page in enumerate(pdf)]
    else:
        with zipfile.ZipFile(p) as z:
            ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            xml=ET.fromstring(z.read('word/document.xml'))
            parts=[]
            for i,el in enumerate(xml.findall('.//w:p',ns)):
                t=''.join(x.text or '' for x in el.findall('.//w:t',ns))
                if t.strip():parts.append({'locator':f'Paragraph {i+1}','text':t})
            if 'docProps/core.xml' in z.namelist():
                core=ET.fromstring(z.read('docProps/core.xml'))
                for el in core:
                    k=el.tag.split('}')[-1]
                    if k in ['title','creator','created','modified'] and el.text:meta[k]=el.text
    plain='\n\n'.join(f"{x['locator']}\n{x['text'].strip()}" for x in parts if x['text'].strip())
    textName=p.name+'.txt';textBytes=plain.encode('utf-8');(TEXT/textName).write_bytes(textBytes)
    tags=[label for label,terms in topics if any(t in p.name.lower() for t in terms)] or ['System design']
    edition=editions.get(p.name,{})
    if edition.get('sha256') and edition['sha256']!=digest:raise ValueError('Publication checksum differs: '+p.name)
    docs.append({'id':key,'title':title,'filename':p.name,'url':'documents/originals/'+p.name,'textUrl':'documents/text/'+textName,'format':p.suffix[1:].upper(),'bytes':p.stat().st_size,'sha256':digest,'textSha256':hashlib.sha256(textBytes).hexdigest(),'textBytes':len(textBytes),'pages':pages,'metadata':meta,'topics':tags,'extraction':'text available' if plain else 'original only','origin':'User supplied project document',**edition})
    for part in parts:
        text=part['text'].strip()
        for offset in range(0,len(text),2200):
            chunk=text[offset:offset+2200]
            if chunk.strip():
                stable=key+'-'+hashlib.sha256((part['locator']+'\0'+str(offset)+'\0'+chunk).encode('utf-8')).hexdigest()[:16]
                identity=(digest,part['locator'],chunk)
                aliases=sorted(set(previous.get((*identity,offset),legacyPrevious.get(identity,[])))-{stable})
                chunks.append({'id':stable,'legacyIds':aliases,'documentId':key,'recordType':'project-source','sourcePath':'documents/originals/'+p.name,'sourceSha256':digest,'title':title,'locator':part['locator'],'offset':offset,'text':chunk,'authority':'Project proposal or source document','interpretation':'Read the original edition and apply current adopted decisions separately.'})
seen=set()
for chunk in chunks:
    for identifier in [chunk['id'],*chunk['legacyIds']]:
        if identifier in seen:raise ValueError('Duplicate source chunk identifier or legacy alias: '+identifier)
        seen.add(identifier)
(ROOT/'public/data/documents.json').write_text(json.dumps({'updatedAt':'2026-12-01','documents':docs},indent=2,ensure_ascii=False),encoding='utf-8')
(ROOT/'public/data/document-chunks.jsonl').write_text('\n'.join(json.dumps(x,ensure_ascii=False) for x in chunks)+'\n',encoding='utf-8')
print(json.dumps({'documents':len(docs),'chunks':len(chunks),'bytes':sum(d['bytes'] for d in docs)}))
