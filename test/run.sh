#!/bin/bash
# run.sh script out cols
cd "$(dirname "$0")"; rm -rf $2; mkdir -p $2; timeout 580 node shot.mjs ../index.html ./$1 $2 ${4:-390x844} ${5:-high} 2>&1 | grep -v ERR_FAILED; cd $2; n=$(ls *.png|wc -l); montage=$(ls *.png|sed 's/^/-i /'|tr '\n' ' '); ffmpeg -loglevel error -y $montage -filter_complex "$(python3 -c "
n=$n;c=$3;import sys
print(''.join(f'[{i}]scale=480:-1[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join('+'.join(['w0']*(i%c)or['0'])+'_'+('+'.join(['h0']*(i//c))or'0') for i in range(n))+':fill=black')")" ../$2.png && echo done
