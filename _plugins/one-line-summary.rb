# 글에 "한 줄 Summary" 제목이 있으면 그 아래 내용을 목록 미리보기에 씁니다.
# 실제로 보여 주는 곳은 _includes/post-summary.html 입니다.
# 제목이 없거나 내용이 비어 있으면 테마의 기본 미리보기(글 앞부분)가 나옵니다.
Jekyll::Hooks.register :site, :post_read, priority: :low do |site|
  site.posts.docs.each do |doc|
    body = doc.content.to_s[/^\#{1,6}[ \t]*한[ \t]*줄[ \t]*summary[ \t#]*\r?\n(.*?)(?=^\#{1,6}[ \t]|\z)/mi, 1]
    body = body.to_s.gsub(/<!--.*?-->/m, "").strip
    doc.data["one_line_summary"] = body unless body.empty?
  end
end
