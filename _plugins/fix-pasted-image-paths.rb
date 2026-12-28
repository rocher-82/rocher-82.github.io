# VS Code에서 붙여넣은 그림은 "../assets/..." 로 링크됩니다.
# 미리보기에서는 맞지만 글 주소(/posts/제목/)에서는 깨지므로 "/assets/..." 로 바꿉니다.
Jekyll::Hooks.register :documents, :pre_render do |doc|
  next unless doc.respond_to?(:content) && doc.content
  next unless doc.collection.label == "posts"

  doc.content = doc.content.gsub(%r{(\]\(<?|src=")(?:\.\./)+assets/}, '\1/assets/')
end
