---
title: "[논문 리뷰] ViT: An Image is Worth 16x16 Words"
categories: [논문 리뷰, Vision]
tags: [vit, transformer, image-classification]
math: true
---

> **논문**: An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale (Dosovitskiy et al., ICLR 2021)
> **링크**: [arXiv 2010.11929](https://arxiv.org/abs/2010.11929)
{: .prompt-info }

## 한 줄 요약

<!-- 다 쓴 뒤 마지막에 채우기. 무엇을 했고 무엇을 보였는지 한 문장 -->

## 문제: 왜 이 연구를 했나

<!-- Abstract와 1절. 당시 vision에서는 무엇이 표준이었고, Transformer를 그대로 쓰기 어려웠던 이유는? -->

## 방법: 어떻게 했나

<!-- 3.1절과 Figure 1. Figure 1을 보지 않고 직접 그려서 여기에 Ctrl+V -->

<!-- 그림의 단계를 자기 말로 설명하기:
     patch로 자르기, linear projection, class token, position embedding, Transformer encoder, MLP head -->

입력 이미지 $x \in \mathbb{R}^{H \times W \times C}$ 를 크기 $P \times P$ 인 patch로 자르면 patch 수는 다음과 같다.

$$
N = \frac{HW}{P^2}
$$

<!-- 예: 224x224 이미지, P=16이면 N은? -->

### CNN과 다른 점

<!-- 3.1절의 inductive bias 문단. CNN에는 있고 ViT에는 거의 없는 것은? -->

## 실험: 무엇을 보여주나

<!-- 표와 그래프마다 숫자 나열 대신 메시지 한 문장씩 -->

- **Table 2** (기존 최고 모델과 비교):
- **Figure 3, 4** (pre-training 데이터 크기의 영향):
- **Figure 5** (연산량 대비 성능):
- **Figure 7** (모델 내부에서 학습된 것):

## Limitation

<!-- 저자가 인정한 한계(5절)와 내가 느낀 한계를 나눠서 쓰기 -->

## 내 생각과 질문

<!-- 이해가 안 된 부분, OpenVLA처럼 뒤에 읽을 논문과 이어지는 부분 -->
