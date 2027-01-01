# 글에서 문장 안의 수식을 $...$ 로 편하게 쓸 수 있게 합니다.
#
# 그냥 두면 수식 안의 _, *, | 를 마크다운이 먼저 해석해서 깨지고,
# {{ 가 있으면 배포가 실패합니다. 그래서 글을 읽은 직후에 안전한 모양으로 바꿉니다.
# 코드와 HTML 주석은 건드리지 않고, math: true 인 글에만 적용합니다.
module InlineMath
  SKIP = /
      ^[ \t]*(?<fence>`{3,}|~{3,}).*?^[ \t]*\k<fence>`*~*[ \t]*$  # 코드 블록
    | (?<tick>`+)(?!`).+?(?<!`)\k<tick>(?!`)                      # 인라인 코드
    | <!--.*?-->                                                  # 주석
    | \\\$                                                        # 글자 그대로의 달러
  /mx
  DISPLAY = /\$\$(?<display>.+?)\$\$/m
  INLINE = /\$(?<inline>(?:\\.|[^$\\\n])+?)\$(?!\d)/
  TOKEN = /#{SKIP}|#{DISPLAY}|#{INLINE}/m

  def self.convert(text)
    text.gsub(TOKEN) do |whole|
      match = Regexp.last_match
      if match[:display]
        "$$#{protect_liquid(match[:display])}$$"
      elsif match[:inline]
        tex = match[:inline].strip.gsub("\\|", "\\Vert ").gsub("|", "\\vert ")
        # 수식 하나만 있는 문단이나 목록은 \$$ 로 시작해야 가운데 큰 수식으로 바뀌지 않습니다.
        alone = match.pre_match.match?(/(?:\A|\n[ \t]*\n|^[ \t]*(?:[-*+>]|\d+\.)[ \t])[ \t]*\z/) && match.post_match.match?(/\A[ \t]*(?:\n|\z)/)
        "#{'\\' if alone}$$#{protect_liquid(tex)}$$"
      else
        whole
      end
    end
  end

  def self.protect_liquid(tex)
    tex.gsub(/\{(?=[{%])/, "{ ")
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  site.documents.each do |doc|
    next unless doc.data["math"] && doc.content

    doc.content = InlineMath.convert(doc.content)
    doc.data["excerpt"] = Jekyll::Excerpt.new(doc) if doc.data["excerpt"].is_a?(Jekyll::Excerpt)
  end
end
