import sys,subprocess,os,glob
from playwright.sync_api import sync_playwright as P
M=glob.glob('/mnt/user-data/uploads/Reseaux Sociaux:claude/04_Medias/Musique/Journey.mp4')[0]
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');q=b.new_page(viewport={'width':1080,'height':1920});q.on('pageerror',lambda e:print('ERR',e));q.goto('http://localhost:8803/jeudi/s.html');q.wait_for_function('window.ok');q.evaluate('document.fonts.ready');D=9
    if sys.argv[1]=='test':
        for t in(0,.8,6):q.evaluate('t=>pose(t)',t);q.screenshot(path=f'/tmp/sj{t}.jpg',type='jpeg',quality=85)
    else:
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-ss','31','-i',M,'-t',str(D),'-af',f'loudnorm=I=-15:TP=-1.5,afade=t=in:d=0.03,afade=t=out:st={D-1}:d=1','-map','0:v','-map','1:a','-c:v','libx264','-profile:v','high','-crf','18','-preset','medium','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(D*30):q.evaluate('t=>pose(t)',i/30);f.stdin.write(q.screenshot(type='jpeg',quality=92))
        f.stdin.close();assert f.wait()==0;os.rename('tmp.mp4','Story_nuits_du_jeudi_ESSAI.mp4')
    b.close()
