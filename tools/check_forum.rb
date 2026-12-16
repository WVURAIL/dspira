# Validate links in the built site without embedding discussions.
require 'yaml'
require 'json'
root = File.expand_path('..', __dir__)
site = File.expand_path(ARGV.fetch(0, '_site'))
config = YAML.safe_load_file(File.join(root, '_data/forum.yml'))
rooms = config.fetch('rooms')
raise 'Missing forum rooms' unless rooms.size == 6
base = "https://github.com/#{config.fetch('repo')}/discussions"
index = File.read(File.join(site, 'forum/index.html'))
rooms.each do |key, room|
  path = key == 'index' ? 'forum/index.html' : "forum/#{key}/index.html"
  link = %Q(href="#{base}/categories/#{room.fetch('slug')}")
  abort "Missing #{link} at #{path}" unless index.include?(link) && File.read(File.join(site, path)).include?(link)
end
links = JSON.parse(File.read(File.join(root, '_data/earlier_discussions.json'))).map { |t| t.fetch('url') }
abort 'Check the nine earlier discussions' unless links.uniq.size >= 9
links.each do |u|
  abort "Missing thread #{u}" unless u.start_with?('https://github.com/WVURAIL/') && index.include?(%Q(href="#{u}"))
end
Dir.glob(File.join(site, '**/*.html')).each do |p|
  abort "Check forum embed in #{p}" if File.read(p).match?(/giscus/i)
end
puts "Verified #{rooms.size} rooms and #{links.size} historical links"
