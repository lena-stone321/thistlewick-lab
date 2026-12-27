# thistlewick-lab

## Live page

`live/index.html` shows the Blender scene in `live/scene.blend` as a 3D page that loads each new version by itself. This repository is public, so the page can be opened from any branch at:

    https://raw.githack.com/lena-stone321/thistlewick-lab/<branch>/live/index.html

To show a change:

1. Run `live/publish.py` in Blender.
2. Commit and push the `live` folder.
3. Run `live/announce.sh`. Open pages change within seconds. Without it, they can take several minutes.
