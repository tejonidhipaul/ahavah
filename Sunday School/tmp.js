
const songs = [
  {
    title: 'Thy Word',
    lyrics: `Thy word is a lamp unto my feet
And a light unto my path.
Thy word is a lamp unto my feet
And a light unto my path.

When I feel afraid, think I've lost my way,
Still You're there right beside me.
And nothing will I fear as long as You are near;
Please be near me to the end.

I will not forget Your love for me, and yet
My heart forever is wandering.
Jesus, be my guide and hold me to Your side,
And I will love You to the end.`,
  },
  {
    title: 'We Want to See Jesus Lifted High',
    lyrics: `We want to see Jesus lifted high
A banner that flies across this land
That all men might see the truth and know
He is the way to heaven

We want to see Jesus lifted high
A banner that flies across this land
That all men might see the truth and know
He is the way to heaven

We want to see, we want to see
We want to see Jesus lifted high
We want to see, we want to see
We want to see Jesus lifted high

Step by step we're moving forward
Little by little we're taking ground
Every prayer a powerful weapon
Strongholds come tumbling down
And down and down and down`,
  },
  {
    title: 'Medley',
    lyrics: `I've been redeemed (I've been redeemed)
By the blood of the Lamb. (by the blood of the Lamb.)
I've been redeemed (I've been redeemed)
By the blood of the Lamb,
I've been redeemed by the blood of the Lamb,
saved and sanctified I am.
All my sins are washed away, I've been redeemed.

Unto Thee, O Lord, do I lift up my soul,
Unto Thee, O Lord, do I lift up my soul.
Oh my God, I trust in Thee,
Let me not be ashamed,
Let not mine enemies triumph over me.

He is my Everything
He is my ALL
He is my Everything
Both great and small
He gave his life for me
Made everything new
He is my everything

Now how about you
Like honey in the Rock
Sweet honey in the Rock
For he tastes like honey in the rock
Oh taste and see that the Lord is Good
For he tastes like honey in the rock`,
  },
  {
    title: 'Blessed Assurance',
    lyrics: `Blessed assurance, Jesus is mine;
Oh, what a foretaste of glory divine!
Heir of salvation, purchase of God,
Born of His Spirit, washed in His blood.

<i>This is my story, this is my song,</i>
<i>Praising my Savior all the day long.</i>
<i>This is my story, this is my song,</i>
<i>Praising my Savior all the day long.</i>

Perfect submission, perfect delight,
Visions of rapture now burst on my sight;
Angels descending, bring from above
Echoes of mercy, whispers of love.

Perfect submission, all is at rest,
I in my Savior am happy and blest;
Watching and waiting, looking above,
Filled with His goodness, lost in His love.`,
  },
  {
    title: 'What A Friend We Have in Jesus',
    lyrics: `What a Friend we have in Jesus,
  All our sins and griefs to bear!
What a privilege to carry
  Everything to God in prayer!
O what peace we often forfeit,
  O what needless pain we bear,
All because we do not carry
  Everything to God in prayer!
2
Have we trials and temptations?
  Is there trouble anywhere?
We should never be discouraged,
  Take it to the Lord in prayer.
Can we find a friend so faithful
  Who will all our sorrows share?
Jesus knows our every weakness,
  Take it to the Lord in prayer.
3
Are we weak and heavy-laden,
  Cumbered with a load of care?
Precious Savior, still our refuge—
  Take it to the Lord in prayer;
Do thy friends despise, forsake thee?
  Take it to the Lord in prayer;
In His arms He’ll take and shield thee,
  Thou wilt find a solace there.`
  }
];

const songButtonsEl = document.getElementById('songButtons');
const songTitleEl = document.getElementById('songTitle');
const lyricsTextEl = document.getElementById('lyricsText');

function renderButtons() {
  songs.forEach((song, index) => {
    const button = document.createElement('button');
    button.className = 'song-button';
    button.type = 'button';
    button.innerHTML = `<strong>${song.title}</strong>`;
    button.addEventListener('click', () => selectSong(index));

    if (index === 0) {
      button.classList.add('active');
    }

    songButtonsEl.appendChild(button);
  });
}

function selectSong(index) {
  const activeButton = songButtonsEl.querySelector('.active');
  if (activeButton) {
    activeButton.classList.remove('active');
  }

  const button = songButtonsEl.children[index];
  button.classList.add('active');

  songTitleEl.textContent = songs[index].title;
  lyricsTextEl.classList.remove('visible');

  setTimeout(() => {
    lyricsTextEl.innerHTML = songs[index].lyrics;
    lyricsTextEl.classList.add('visible');
  }, 120);
}

function init() {
  renderButtons();
  selectSong(0);
}

init();
    