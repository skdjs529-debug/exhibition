let cam;
let filterGif;
let gifAspect;

function preload() {
  filterGif = loadImage("ipad live 3.gif");
}

function setup() {
  // GIF 비율 계산
  gifAspect = filterGif.width / filterGif.height;

  // GIF 비율 기준 캔버스 크기
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  createCanvas(canvasWidth, canvasHeight);

  // 카메라 크기 GIF 비율 맞춤
  cam = createCapture(VIDEO);
  cam.size(width, height);
  cam.hide();
}

function draw() {
  background(0);

  push();
  // 카메라만 미러링
  translate(width, 0);
  scale(-1, 1);
  image(cam, 0, 0, width, height);
  pop();

  // GIF는 원본 그대로
  image(filterGif, 0, 0, width, height);
}

// 브라우저 창 크기 변경 시 GIF 비율 유지
function windowResized() {
  let canvasWidth = windowWidth;
  let canvasHeight = canvasWidth / gifAspect;

  if (canvasHeight > windowHeight) {
    canvasHeight = windowHeight;
    canvasWidth = canvasHeight * gifAspect;
  }

  resizeCanvas(canvasWidth, canvasHeight);
  cam.size(width, height);
}