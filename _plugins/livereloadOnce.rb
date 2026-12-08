# Jekyll sends one reload message per rendered page; with ~800 posts that floods
# the browser and trips its history/navigation throttle. One message is enough.
module LiveReloadOnce
  def reload(pages)
    super(pages.first(1))
  end
end

require "jekyll/commands/serve/live_reload_reactor"
Jekyll::Commands::Serve::LiveReloadReactor.prepend(LiveReloadOnce)
