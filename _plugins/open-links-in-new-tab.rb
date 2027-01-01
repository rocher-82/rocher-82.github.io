# 글과 About 본문의 링크를 새 탭에서 엽니다.
# 같은 페이지 안에서 움직이는 링크(#제목, 각주)와 메일 링크는 그대로 둡니다.
Jekyll::Hooks.register :documents, :post_convert do |doc|
  doc.content = doc.content.gsub(/<a\s[^>]*>/) do |tag|
    href = tag[/\shref="([^"]*)"/, 1]
    next tag if href.nil? || href.empty? || tag =~ /\starget=/
    next tag if href.start_with?("#", "mailto:", "#{doc.url}#")

    tag.sub(/<a\s/, '<a target="_blank" rel="noopener" ')
  end
end
