---
title: "논문 용어 정리"
categories: [논문 리뷰, Terminology]
tags: [terminology]
math: true
pin: true
---

논문을 읽으면서 새로 알게 된 용어를 정리합니다. 새 논문을 읽을 때마다 추가합니다.

<!-- 리뷰에서 링크 걸기: [inductive bias](/posts/terminology/#inductive-bias) -->

## 학습

### Batch

- 전체 dataset을 다 보고 나서 parameter를 고치려면 많은 계산량이 필요하다.
- dataset를 여러 batch로 나누어, 하나의 batch가 끝나면 parameter를 고친다. &rarr; SGD 등
- dataset이 1000개이고 총 10개의 batch로 나눈다면, batch size는 100이 된다.


### Epoch

- dataset 전체를 보는 횟수
- 1 epoch는 여러 batch로 이루어져 있다.


### SGD

- **S**tochastic **G**radient **D**escent
- Gradient Descent를 발전시켜, 더 빠르게 loss function의 local minimum을 찾아낸다.
- 전체 dataset 대신 무작위로 뽑은 batch로 gradient를 계산해 parameter를 더 자주 고친다.
- model이 학습할 때 parameter를 고치는 방법 중 하나


### Adam Optimizer

- SGD와 마찬가지로 parameter optimizer의 일종
- 보통 SGD보다 더 빠르게 수렴하지만 메모리를 많이 쓴다.
- ViT는 pre-training에 Adam을, fine-tuning에 SGD를 사용하였다.
- [논문] ICLR 2015 [arXiv](https://arxiv.org/abs/1412.6980)


### Transfer learning

- transfer: (training 할 때) 새 task로 옮긴다는 의미
- Big Transfer(BiT): 대규모 pre-training 뒤에 fine-tuning하는 방법을 제시  
[논문] Google Research, ECCV 2020 [arXiv](https://arxiv.org/abs/1912.11370)
- "Transfer to ImageNet"은 pre-training한 모델을 ImageNet에 옮겨 성능을 평가했다는 뜻이다. 보통 ImageNet의 학습용 데이터로 fine-tuning한 뒤, 평가용 데이터로 정확도를 측정한다. ImageNet을 비롯한 많은 dataset은 처음부터 학습용과 평가용으로 나뉘어 배포된다.


### Self-supervision


- supervised learning, 즉 지도학습은 사람이 일일이 정답을 달아줘야 한다.
- self-supervision, 즉 자기지도학습은 말 그대로 데이터 자체에서 문제와 정답을 만들어 스스로 학습하는 방법이다.
  - BERT는 무작위로 고른 단어를 가리고 맞힌다. (encoder)
  - GPT는 앞 단어들만 보고 다음 단어를 예측한다. (decoder)


## 모델

### ResNet

- **Res**idual **Net**work, 2015년에 나온 대표적인 CNN
- residual connection, 즉 자기 자신을 유지해 잔차 성분만 더한다는 개념은 transformer에서도 사용된다.
- [논문] Microsoft Research, 2015 [arXiv](https://arxiv.org/abs/1512.03385)


### GELU

- **G**aussian **E**rror **L**inear **U**nit, 활성화 함수의 일종

$$ GELU(x) = x \cdot \Phi (x) $$

- ReLU(Rectified Linear Unit)는 $ \max(0,x) $의 간단한 함수이지만, 0에서 꺾이는 문제가 있다.
- GELU는 전 구간에서 smooth하여 transformer 기반 MLP 블록에서 자주 쓰인다.
- 함수가 복잡하여 근사식을 사용하기도 한다.

<img src="../assets/img/posts/terminology/image.png" alt="ReLU와 GELU 비교" width="400">_ReLU와 GELU 비교 (wikipedia)_

- [논문] 2016 [arXiv](https://arxiv.org/abs/1606.08415)

### Inductive bias

- 귀납 편향, 보지 못했던 새 data에 대해서도 잘 예측할 수 있도록 미리 깔아주는 가정
- CNN의 inductive bias는 대표적으로 두 가지가 있다. 이 두 가지 가정이 대부분 맞기 때문에 CNN은 적은 dataset을 학습하더라도 잘 맞지만 표현력이 제한될 수 있다. &rarr; ViT는 inductive bias를 거의 쓰지 않기 때문에 많은 dataset이 필요하다.
  - translation equivariance: 물체가 옆으로 가면 특징도 똑같이 옮겨감
  - locality: 가까운 pixel끼리 관련이 더 깊다. 

### LN

- **L**ayer **N**ormalization, 각 layer마다 벡터들을 정규화하여 평균 0, 표준편차 1로 맞추는 작업
- 처음 transformer에서는 MSA와 MLP를 지난 뒤에 LN을 수행하였다. 그러나 LN을 먼저 수행하는 pre-norm이 더 안정적이라고 알려지면서 ViT에서는 pre-norm 방식으로 사용한다.


## 분석

### Cosine similarity

- 두 벡터가 얼마나 비슷한지 나타내기 위해 $$\cos\theta = \frac{A \cdot B}{\lVert A \rVert \lVert B \rVert}$$ 를 계산
- 같은 방향일 때 최대 1이고 반대 방향일 때 최소 -1


### PCA

- **P**rincipal **C**omponent **A**nalysis, 주성분 분석
- 분산이 큰 방향을 새 좌표축(주성분)으로 잡아 핵심만 남김, 이 과정을 반복하여 서로 직교하는 여러 주성분을 추출
- 차원을 줄이고 노이즈를 제거하는 역할


## 기타

### SOTA

- **S**tate **O**f **T**he **A**rt
- 최첨단의, 현재로서 가장 좋은 성능을 내는 (art의 경지)
- ViT 전까지 image classification의 SOTA는 CNN이었다. (ViT, 2020)


### Scalability

- 확장성, 규모를 키워도 잘 작동하는 성질
- transformer 성공의 가장 큰 이유 중 하나는 scalability다.  
= dataset과 parameter 수를 키울 때 모델의 성능이 saturation 되지 않고 계속해서 좋아진다.


### TPU

- Google이 머신러닝을 위해 설계한 ASIC
- 대규모 행렬 연산에 특화되어 있다.
- 2026년 현재 v8까지 나왔다.


### exaFLOPs

- exa: $10^{18}$, 100경
- FLOP: floating point operation, 소수 덧셈이나 곱셈 한 번
- training 시 요구되는 연산량의 단위