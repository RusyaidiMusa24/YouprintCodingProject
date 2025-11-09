#### Only ChatGPT was used in the making of this project

Note, here are some queries sent to ChatGPT alongside my personal comments on the generated response and actions taken with the relevant information

> react-router vs react-router-dom

The gist here is that react-router-dom and react-router-native were merged into react-router v6 onwards

> provide an implementation for react query infinite scrolling

Tanstack-query is an efficient tool for managing requests and caching

> migrate this useState to a redux store

Search and Results were initially stored in an ephemeral state that was lost when navigating away, this was solved by storing them in redux

> suggest fade-in animations for tailwindcss

Ended up using tailwind-animate, note that tailwindv4 does not support traditional js plugins, opts for css imports

> provide some template styling in tailwind for details and skeletons

Many styles were generated and modified

> identify an issue with incorrect animations

Due to how react manages div replacement, an issue was found where animations were merged on load, and fixed by strictly defining div keys
