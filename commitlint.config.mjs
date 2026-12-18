// Commit messages follow Conventional Commits: https://www.conventionalcommits.org
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Bodies keep each paragraph on one line, as GitHub writes squash messages,
    // so don't limit their line length.
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
  },
};
