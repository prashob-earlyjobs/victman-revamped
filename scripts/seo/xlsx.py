import zipfile, re, sys, json
import xml.etree.ElementTree as ET
NS={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main','r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
def load(path):
    z=zipfile.ZipFile(path)
    ss=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',NS):
            ss.append(''.join(t.text or '' for t in si.iter('{%s}t'%NS['m'])))
    wb=ET.fromstring(z.read('xl/workbook.xml'))
    rels=ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
    rmap={r.get('Id'):r.get('Target') for r in rels}
    out={}
    for s in wb.find('m:sheets',NS):
        t=rmap[s.get('{%s}id'%NS['r'])]
        t='xl/'+t.lstrip('/').replace('xl/','')
        root=ET.fromstring(z.read(t))
        rows=[]
        for row in root.iter('{%s}row'%NS['m']):
            vals={}
            for c in row.findall('m:c',NS):
                ref=c.get('r'); col=re.match(r'[A-Z]+',ref).group()
                ci=0
                for ch in col: ci=ci*26+ord(ch)-64
                v=c.find('m:v',NS); typ=c.get('t')
                if typ=='s' and v is not None: val=ss[int(v.text)]
                elif typ=='inlineStr': val=''.join(x.text or '' for x in c.iter('{%s}t'%NS['m']))
                else: val=v.text if v is not None else None
                vals[ci-1]=val
            if vals:
                rows.append([vals.get(i) for i in range(max(vals)+1)])
        out[s.get('name')]=rows
    return out
if __name__=='__main__':
    d=load(sys.argv[1])
    for k,rows in d.items():
        print('==',k,len(rows))
        for r in rows[:3]: print([ (str(c)[:70] if c else c) for c in r])
