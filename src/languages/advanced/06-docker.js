// Stage 6: Docker. It cannot run in a browser, so these topics are read-only.
const py = String.raw
const stage = 'Stage 6: Docker'

export default [
  {
    id: 'adv-docker',
    stage,
    title: 'Docker: images and containers',
    analogy: 'A tiffin box: the food and everything needed travel together and are the same everywhere.',
    definition: 'Docker packs an app with everything it needs. An image is the package; a container is a running copy of it.',
    explain: [
      'It solves "it works on my computer".',
      'One image can start many containers.',
      'Containers share the computer\'s system, so they are much lighter than virtual machines.',
      'Docker Hub is a store of ready images, such as python and postgres.',
      'Install and try it with the "On your computer" tab.',
    ],
    mistake: 'Keeping important data only inside a container. Deleting the container deletes it; use a volume.',
    examples: [
      {
        title: 'Try Docker',
        code: py`docker run hello-world
docker run -it python:3.14-slim python
docker images
docker ps -a`,
      },
    ],
    quiz: [
      { q: 'A running copy of an image is a', options: ['container', 'volume', 'branch'], answer: 0 },
      { q: 'Compared with a virtual machine, a container is', options: ['lighter', 'heavier', 'the same'], answer: 0 },
      { q: 'To keep data after a container is removed use a', options: ['volume', 'comment', 'bigger image'], answer: 0 },
    ],
    interview: [
      ['Image and container?', 'An image is a read-only template. A container is a running instance of it.'],
      ['Docker or a virtual machine?', 'A virtual machine includes a whole operating system. A container shares the host kernel, so it starts fast and is small.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-dockerfile',
    stage,
    title: 'A Dockerfile for Python',
    analogy: 'A recipe: follow the same steps and you get the same dish every time.',
    definition: 'A Dockerfile is a text file of steps that builds an image.',
    explain: [
      'FROM picks the starting image. WORKDIR sets the folder. COPY brings files in.',
      'RUN works while building. CMD is what runs when the container starts.',
      'Copy requirements.txt and install before copying the code, so Docker can reuse that layer.',
      '.dockerignore keeps folders such as .venv out of the image.',
    ],
    mistake: 'Copying passwords or .env files into an image. Anyone with the image can read them.',
    examples: [
      {
        title: 'Dockerfile',
        code: py`FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "app.py"]`,
      },
      {
        title: '.dockerignore',
        code: py`.venv
__pycache__
.git
.env`,
      },
    ],
    quiz: [
      { q: 'Which line runs when the container starts?', options: ['CMD', 'RUN', 'FROM'], answer: 0 },
      { q: 'Why copy requirements.txt first?', options: ['the install step can be reused', 'it is required by Python', 'it looks nicer'], answer: 0 },
    ],
    interview: [
      ['RUN and CMD?', 'RUN executes while the image is built. CMD is the default command when a container starts.'],
      ['How do you make an image smaller?', 'Use a slim base image, add a .dockerignore and avoid installing what you do not need.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-docker-commands',
    stage,
    title: 'Everyday Docker commands',
    analogy: 'The buttons of a remote control: a few of them do almost everything.',
    definition: 'A small set of commands builds, runs, checks, stops and removes containers.',
    explain: [
      'docker build -t name . builds an image from the Dockerfile in this folder.',
      'docker run -p 8000:8000 name opens the container port on your computer.',
      '-d runs it in the background. docker logs shows its output.',
      'docker exec -it name sh opens a shell inside it.',
    ],
    mistake: 'Forgetting -p, so the app runs but the browser cannot reach it.',
    examples: [
      {
        title: 'Build and run',
        code: py`docker build -t myapp .
docker run -d -p 8000:8000 --name web myapp`,
      },
      {
        title: 'Check what is happening',
        code: py`docker ps
docker logs web
docker exec -it web sh`,
      },
      {
        title: 'Stop and clean up',
        code: py`docker stop web
docker rm web
docker rmi myapp`,
      },
    ],
    quiz: [
      { q: '-p 8000:8000 means', options: ['connect a computer port to a container port', 'set a password', 'run 8000 copies'], answer: 0 },
      { q: 'To see the output of a container', options: ['docker logs', 'docker build', 'docker rm'], answer: 0 },
      { q: '-d means', options: ['run in the background', 'delete', 'download only'], answer: 0 },
    ],
    interview: [
      ['How do you debug a container that stops at once?', 'Read docker logs, check docker ps -a for the exit code, and run the image with a shell.'],
      ['What does -t do in docker build?', 'It gives the image a name and tag.'],
    ],
    readOnly: true,
  },
  {
    id: 'adv-compose',
    stage,
    title: 'Docker Compose',
    analogy: 'A conductor: one signal and the whole band starts together.',
    definition: 'Docker Compose starts several containers, such as an app and a database, from one file.',
    explain: [
      'compose.yaml lists the services.',
      'Services reach each other by name, for example host "db".',
      'docker compose up --build starts everything. docker compose down stops and removes it.',
      'Use volumes so database data survives.',
    ],
    mistake: 'Using localhost to reach another service. Inside a container, localhost is that container itself.',
    examples: [
      {
        title: 'compose.yaml: an app and a database',
        code: py`services:
  web:
    build: .
    ports:
      - "8000:8000"
    depends_on:
      - db
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: change-me
    volumes:
      - data:/var/lib/postgresql/data

volumes:
  data:`,
      },
      {
        title: 'Commands',
        code: py`docker compose up --build
docker compose ps
docker compose logs web
docker compose down`,
      },
    ],
    quiz: [
      { q: 'Compose is used to', options: ['run several containers together', 'write Python', 'replace Git'], answer: 0 },
      { q: 'One service reaches another using', options: ['its service name', 'localhost', 'the file name'], answer: 0 },
    ],
    interview: [
      ['Why use Compose?', 'The whole setup is written in one file and starts with one command, the same for everyone.'],
      ['Does depends_on wait until the database is ready?', 'No. It only sets the start order. Use a healthcheck or retry the connection.'],
    ],
    readOnly: true,
  },
]
