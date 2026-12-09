"use strict";var vr=Object.create;var rt=Object.defineProperty;var _r=Object.getOwnPropertyDescriptor;var Tr=Object.getOwnPropertyNames;var wr=Object.getPrototypeOf,Or=Object.prototype.hasOwnProperty;var Br=(e,r)=>{for(var t in r)rt(e,t,{get:r[t],enumerable:!0})},ta=(e,r,t,n)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of Tr(r))!Or.call(e,a)&&a!==t&&rt(e,a,{get:()=>r[a],enumerable:!(n=_r(r,a))||n.enumerable});return e};var je=(e,r,t)=>(t=e!=null?vr(wr(e)):{},ta(r||!e||!e.__esModule?rt(t,"default",{value:e,enumerable:!0}):t,e)),Lr=e=>ta(rt({},"__esModule",{value:!0}),e);var Lo={};Br(Lo,{default:()=>Bo});module.exports=Lr(Lo);var ke=require("@raycast/api"),Ct=require("@raycast/utils"),oe=require("react");var pa=require("@octokit/rest"),la=require("@raycast/api"),ca=require("@raycast/utils"),ya=require("graphql-request");var b=je(require("graphql-tag")),ze=b.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,qr=b.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${ze}
`,pe=b.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,Ge=b.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${pe}
`,nt=b.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${Ge}
  ${ze}
  ${pe}
`,Vr=b.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${Ge}
  ${ze}
  ${pe}
`,aa=b.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,ra=b.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,na=b.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Nr=b.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,oa=b.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${Ge}
  ${Nr}
`,ia=b.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${ze}
  ${Ge}
  ${pe}
`,Fr=b.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    reviews(first: 10, states: [PENDING, APPROVED, CHANGES_REQUESTED]) {
      totalCount
      nodes {
        state
        author {
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${ze}
  ${Ge}
  ${pe}
`,kr=b.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,sa=b.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,ft=b.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,jr=b.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,zr=b.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Gr=b.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Hr=b.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,$r=b.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${qr}
`,Qr=b.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,Wr=b.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${pe}
`,Kr=b.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,Yr=b.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Vr}
`,Xr=b.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${nt}
`,Zr=b.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${nt}
`,Jr=b.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,en=b.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,tn=b.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,an=b.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,rn=b.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,nn=b.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${nt}
`,on=b.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${aa}
`,sn=b.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ra}
`,un=b.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${aa}
  ${ra}
`,pn=b.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${na}
`,ln=b.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${na}
`,cn=b.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,yn=b.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${oa}
`,dn=b.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ia}
`,Sn=b.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Fr}
`,bn=b.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${pe}
`,In=b.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,gn=b.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${kr}
`,Mn=b.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,mn=b.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Rn=b.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,An=b.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Pn=b.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,En=b.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Cn=b.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,fn=b.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Dn=b.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,xn=b.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Un=b.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,hn=b.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,vn=b.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,_n=b.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Tn=b.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${ia}
`,wn=b.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${ft}
`,On=b.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${ft}
`,Bn=b.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Ln=b.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,qn=b.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${sa}
  ${pe}
`,Vn=b.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${sa}
`,Nn=b.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${nt}
`,Fn=b.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${jr}
`,kn=b.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,jn=b.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,zn=b.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${ft}
`,Gn=b.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${pe}
  ${oa}
`,Hn=b.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${pe}
`,$n=b.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,Qn=(e,r,t,n)=>e();function ua(e,r=Qn){return{createLinkedBranch(t,n,a){return r(o=>e.request({document:zr,variables:t,requestHeaders:{...n,...o},signal:a}),"createLinkedBranch","mutation",t)},createRef(t,n,a){return r(o=>e.request({document:Gr,variables:t,requestHeaders:{...n,...o},signal:a}),"createRef","mutation",t)},deleteLinkedBranch(t,n,a){return r(o=>e.request({document:Hr,variables:t,requestHeaders:{...n,...o},signal:a}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,n,a){return r(o=>e.request({document:$r,variables:t,requestHeaders:{...n,...o},signal:a}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,n,a){return r(o=>e.request({document:Qr,variables:t,requestHeaders:{...n,...o},signal:a}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,n,a){return r(o=>e.request({document:Wr,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,n,a){return r(o=>e.request({document:Kr,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryProjectsForIssues","query",t)},issueDetails(t,n,a){return r(o=>e.request({document:Yr,variables:t,requestHeaders:{...n,...o},signal:a}),"issueDetails","query",t)},searchIssues(t,n,a){return r(o=>e.request({document:Xr,variables:t,requestHeaders:{...n,...o},signal:a}),"searchIssues","query",t)},issueByNumber(t,n,a){return r(o=>e.request({document:Zr,variables:t,requestHeaders:{...n,...o},signal:a}),"issueByNumber","query",t)},closeIssue(t,n,a){return r(o=>e.request({document:Jr,variables:t,requestHeaders:{...n,...o},signal:a}),"closeIssue","mutation",t)},reopenIssue(t,n,a){return r(o=>e.request({document:en,variables:t,requestHeaders:{...n,...o},signal:a}),"reopenIssue","mutation",t)},changeIssueAssignees(t,n,a){return r(o=>e.request({document:tn,variables:t,requestHeaders:{...n,...o},signal:a}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,n,a){return r(o=>e.request({document:an,variables:t,requestHeaders:{...n,...o},signal:a}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,n,a){return r(o=>e.request({document:rn,variables:t,requestHeaders:{...n,...o},signal:a}),"addIssueToProject","mutation",t)},createIssue(t,n,a){return r(o=>e.request({document:nn,variables:t,requestHeaders:{...n,...o},signal:a}),"createIssue","mutation",t)},searchIssueMentions(t,n,a){return r(o=>e.request({document:on,variables:t,requestHeaders:{...n,...o},signal:a}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,n,a){return r(o=>e.request({document:sn,variables:t,requestHeaders:{...n,...o},signal:a}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,n,a){return r(o=>e.request({document:un,variables:t,requestHeaders:{...n,...o},signal:a}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,n,a){return r(o=>e.request({document:pn,variables:t,requestHeaders:{...n,...o},signal:a}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,n,a){return r(o=>e.request({document:ln,variables:t,requestHeaders:{...n,...o},signal:a}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,n,a){return r(o=>e.request({document:cn,variables:t,requestHeaders:{...n,...o},signal:a}),"changeProjectStatus","mutation",t)},projectDetails(t,n,a){return r(o=>e.request({document:yn,variables:t,requestHeaders:{...n,...o},signal:a}),"projectDetails","query",t)},searchPullRequests(t,n,a){return r(o=>e.request({document:dn,variables:t,requestHeaders:{...n,...o},signal:a}),"searchPullRequests","query",t)},pullRequestDetails(t,n,a){return r(o=>e.request({document:Sn,variables:t,requestHeaders:{...n,...o},signal:a}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,n,a){return r(o=>e.request({document:bn,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,n,a){return r(o=>e.request({document:In,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,n,a){return r(o=>e.request({document:gn,variables:t,requestHeaders:{...n,...o},signal:a}),"pullRequestCommits","query",t)},closePullRequest(t,n,a){return r(o=>e.request({document:Mn,variables:t,requestHeaders:{...n,...o},signal:a}),"closePullRequest","mutation",t)},reopenPullRequest(t,n,a){return r(o=>e.request({document:mn,variables:t,requestHeaders:{...n,...o},signal:a}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,n,a){return r(o=>e.request({document:Rn,variables:t,requestHeaders:{...n,...o},signal:a}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,n,a){return r(o=>e.request({document:An,variables:t,requestHeaders:{...n,...o},signal:a}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,n,a){return r(o=>e.request({document:Pn,variables:t,requestHeaders:{...n,...o},signal:a}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,n,a){return r(o=>e.request({document:En,variables:t,requestHeaders:{...n,...o},signal:a}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,n,a){return r(o=>e.request({document:Cn,variables:t,requestHeaders:{...n,...o},signal:a}),"addPullRequestToProject","mutation",t)},requestReview(t,n,a){return r(o=>e.request({document:fn,variables:t,requestHeaders:{...n,...o},signal:a}),"requestReview","mutation",t)},mergePullRequest(t,n,a){return r(o=>e.request({document:Dn,variables:t,requestHeaders:{...n,...o},signal:a}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,n,a){return r(o=>e.request({document:xn,variables:t,requestHeaders:{...n,...o},signal:a}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,n,a){return r(o=>e.request({document:Un,variables:t,requestHeaders:{...n,...o},signal:a}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,n,a){return r(o=>e.request({document:hn,variables:t,requestHeaders:{...n,...o},signal:a}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,n,a){return r(o=>e.request({document:vn,variables:t,requestHeaders:{...n,...o},signal:a}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,n,a){return r(o=>e.request({document:_n,variables:t,requestHeaders:{...n,...o},signal:a}),"createPullRequest","mutation",t)},initPullRequest(t,n,a){return r(o=>e.request({document:Tn,variables:t,requestHeaders:{...n,...o},signal:a}),"initPullRequest","mutation",t)},searchRepositories(t,n,a){return r(o=>e.request({document:wn,variables:t,requestHeaders:{...n,...o},signal:a}),"searchRepositories","query",t)},myLatestRepositories(t,n,a){return r(o=>e.request({document:On,variables:t,requestHeaders:{...n,...o},signal:a}),"myLatestRepositories","query",t)},milestonesForRepository(t,n,a){return r(o=>e.request({document:Bn,variables:t,requestHeaders:{...n,...o},signal:a}),"milestonesForRepository","query",t)},commentsForPullRequest(t,n,a){return r(o=>e.request({document:Ln,variables:t,requestHeaders:{...n,...o},signal:a}),"commentsForPullRequest","query",t)},dataForRepository(t,n,a){return r(o=>e.request({document:qn,variables:t,requestHeaders:{...n,...o},signal:a}),"dataForRepository","query",t)},searchRepositoryBranches(t,n,a){return r(o=>e.request({document:Vn,variables:t,requestHeaders:{...n,...o},signal:a}),"searchRepositoryBranches","query",t)},repositoryIssues(t,n,a){return r(o=>e.request({document:Nn,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryIssues","query",t)},repositoryReleases(t,n,a){return r(o=>e.request({document:Fn,variables:t,requestHeaders:{...n,...o},signal:a}),"repositoryReleases","query",t)},addStar(t,n,a){return r(o=>e.request({document:kn,variables:t,requestHeaders:{...n,...o},signal:a}),"addStar","mutation",t)},removeStar(t,n,a){return r(o=>e.request({document:jn,variables:t,requestHeaders:{...n,...o},signal:a}),"removeStar","mutation",t)},myStarredRepositories(t,n,a){return r(o=>e.request({document:zn,variables:t,requestHeaders:{...n,...o},signal:a}),"myStarredRepositories","query",t)},getViewer(t,n,a){return r(o=>e.request({document:Gn,variables:t,requestHeaders:{...n,...o},signal:a}),"getViewer","query",t)},getViewerStats(t,n,a){return r(o=>e.request({document:Hn,variables:t,requestHeaders:{...n,...o},signal:a}),"getViewerStats","query",t)},getViewerStatsDetails(t,n,a){return r(o=>e.request({document:$n,variables:t,requestHeaders:{...n,...o},signal:a}),"getViewerStatsDetails","query",t)}}}var Dt=null,xt=null,da=null,Wn=(0,la.getPreferenceValues)();function Kn({token:e,type:r}){let t=r==="personal"?`token ${e}`:`bearer ${e}`;da=e,Dt=ua(new ya.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),xt=new pa.Octokit({auth:e})}var Sa=ca.OAuthService.github({personalAccessToken:Wn.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Kn});function P(){if(!Dt||!xt)throw new Error("GitHub clients not initialized");return{github:Dt,octokit:xt,token:da}}var De=require("@raycast/api"),Yn=je(require("react")),Ia=require("react/jsx-runtime");function Xn(e){let r=e.min||1,t=e.max||100,n=e.default||10,o=(0,De.getPreferenceValues)()[e.name]||"",d=Number(o);return isNaN(d)||d<r||d>t?n:d}function ba(){return Math.min(Xn({name:"numberOfResults",default:50}),25)}var _e=require("@raycast/api"),Ma=require("lodash"),ma=require("react");function D(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var He=require("react/jsx-runtime"),ga=["apollo-11","rails","gridsome","youtube-dl","iterm2","vscode","textmate","swift","tensorflow","grdb"];function Ut({searchText:e,isLoading:r,error:t}){let n=(0,ma.useMemo)(()=>ga[(0,Ma.random)(0,ga.length-1)],[]);return t?(0,He.jsx)(_e.List.EmptyView,{icon:_e.Icon.Warning,title:"Failed to Load Repositories",description:D(t)}):e.length>0&&r?(0,He.jsx)(_e.List.EmptyView,{title:"Searching repositories..."}):e.length>0&&!r?(0,He.jsx)(_e.List.EmptyView,{title:"No repositories found"}):(0,He.jsx)(_e.List.EmptyView,{title:`Type query e.g "${n}"`})}var Be=require("@raycast/api"),Ue=require("date-fns");var $e=require("@raycast/api");function V(e){return e?{icon:{source:e.avatarUrl??$e.Icon.Person,mask:$e.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:$e.Icon.Person,text:"Unknown"}}var S=require("@raycast/api"),Cr=require("@raycast/utils");var We=require("node:child_process"),Pa=require("node:fs"),vt=require("node:os"),Ea=require("node:util"),k=require("@raycast/api"),Ca=require("@raycast/utils");function ht(e){return[...e.userLogin?[`user:${e.userLogin}`]:[],...(e.orgLogins??[]).filter(t=>!!t).map(t=>`org:${t}`)].join(" ")}function Ra(e,r){let t=(r??"").split(/\s+/).map(a=>/^(?:user|org):(.+)$/i.exec(a)?.[1]?.toLowerCase()).filter(a=>!!a);if(t.length===0)return!0;let n=e.split("/")[0]?.toLowerCase();return t.includes(n)}var fa=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:k.Color.PrimaryText},shortcut:k.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:k.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:k.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:k.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:k.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:k.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:k.Color.PrimaryText}}],Zn=25;async function Da(e){let{application:r,baseClonePath:t,repositoryCloneProtocol:n}=(0,k.getPreferenceValues)(),a=`${t}/${e.name}`,o=a.replace(/^~/,(0,vt.homedir)()),d=r?["-a",r.path,o]:[o],u=await(0,k.showToast)({title:`Opening ${e.name}`,message:`at ${a}`,style:k.Toast.Style.Animated});if(!(0,Pa.existsSync)(a.replace("~",(0,vt.homedir)())))try{(0,We.execFileSync)("git",Ke(e.nameWithOwner,n),{cwd:t})}catch(i){u.style=k.Toast.Style.Failure,u.title="Error while cloning the repository",u.message=D(i),console.error(i);return}try{(0,We.execFileSync)("open",d)}catch(i){u.style=k.Toast.Style.Failure,u.title="Error while opening the repository",u.message=D(i),console.error(i);return}u.title="Code editor launched!",u.style=k.Toast.Style.Success}function xa(e,r){let[t,n]=(0,Ca.useCachedState)("history",[]);function a(i){let p=[i,...t?.filter(c=>c.id!==i.id)??[]].slice(0,Zn);n(p)}function o(i){n(p=>(p??[]).map(c=>c.id===i.id?{...c,viewerHasStarred:i.viewerHasStarred,stargazerCount:i.stargazerCount}:c))}function d(i){n(p=>(p??[]).filter(c=>c.id!==i.id))}let u=t;return e&&(u=u.filter(i=>i.nameWithOwner.toLowerCase().includes(e.toLowerCase()))),r&&(u=u.filter(i=>Ra(i.nameWithOwner,r))),{data:u,visitRepository:a,updateRepository:o,removeRepository:d}}var Tt=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Jn=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],eo=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],Ua=Tt[0].value,ei=Jn[0].value,ti=eo[0].value,ha=["https","ssh"],va={https:"HTTPS",ssh:"SSH"},ot=["git","gh"],it={git:"Git",gh:"GitHub CLI"},_a=(e,r,t)=>{let n=t?.gitFlags?.join(" ")??"",a=(t?.targetDir??"").replace(/"/g,'\\"'),o=pt(e,r),d=`git clone ${n} ${o}`;return a&&(d+=` "${a}"`),d},Ke=(e,r,t)=>{let n=t?.gitFlags??[],a=t?.targetDir??"",o=["clone",...n,pt(e,r)];return a&&o.push(a),o},st=(e,r)=>{let t=r?.gitFlags??[],n=r?.targetDir??"",a=["repo","clone",e];return n&&a.push(n),t.length>0&&a.push("--",...t),a},_t=(0,Ea.promisify)(We.execFile),to=["/gh","\\gh","/gh.exe","\\gh.exe"],Qe="\x1B",Aa="\x07",ao=new RegExp(`${Qe}][^${Aa}${Qe}]*(?:${Aa}|${Qe}\\\\)`,"g"),ro=new RegExp(`${Qe}\\[[0-9;?]*[A-Za-z]`,"g"),no=new RegExp(`${Qe}\\([0-9A-Za-z]`,"g");function oo(e){let r=e.replace(ao,"").replace(ro,"").replace(no,"");for(let t of r.split(/\r?\n/)){let n=t.trim();if(!(!n||/^(alias|builtin|function)\s/i.test(n))&&to.some(a=>n.endsWith(a)))return n}}async function io(){let e=process.env.SHELL;if(e)for(let r of["-l","-i"])try{let{stdout:t}=await _t(e,[r,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),n=oo(t.toString());if(n)return n}catch{}return"gh"}async function ut(){let e=await io();try{await _t(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await _t(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var pt=(e,r)=>r==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;function Ta(e,r,t=""){if(!r)return e;let n=M=>M.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\//,"https://github.com/$1/$2/blob/"),a=r.slice(0,r.lastIndexOf("/")+1),o=t?r.slice(0,r.length-t.length):a,d=n(a),u=n(o),i=M=>/^[a-z][a-z0-9+.-]*:/i.test(M)||M.startsWith("//")||M.startsWith("#"),p=(M,m,x)=>{let f=M.trim();if(!f||i(f))return M;try{return f.startsWith("/")?new URL(f.replace(/^\/+/,""),x).toString():new URL(f,m).toString()}catch{return M}},c="((?:\\([^)]*\\)|[^()\\s])+)([^)]*)",y=new RegExp(`!\\[([^\\]]*)\\]\\(${c}\\)`,"g"),g=new RegExp(`(?<!!)\\[([^\\]]+)\\]\\(${c}\\)`,"g");return e.replace(y,(M,m,x,f)=>`![${m}](${p(x,a,o)}${f})`).replace(g,(M,m,x,f)=>`[${m}](${p(x,d,u)}${f})`).replace(/(<img[^>]+src=["'])([^"']+)(["'])/gi,(M,m,x,f)=>`${m}${p(x,a,o)}${f}`).replace(/(<a[^>]+href=["'])([^"']+)(["'])/gi,(M,m,x,f)=>`${m}${p(x,d,u)}${f}`)}var wa=require("child_process"),Oa=je(require("path")),Ba=require("util"),B=require("@raycast/api"),le=require("@raycast/utils"),La=require("react");var $=require("react/jsx-runtime");function wt({repository:e}){let{octokit:r}=P(),{application:t,baseClonePath:n,repositoryCloneProtocol:a}=(0,B.getPreferenceValues)(),{data:o,isLoading:d}=(0,le.useCachedPromise)(async y=>(await r.repos.listBranches({owner:y.owner.login,repo:y.name})).data.map(M=>M.name),[e]),{itemProps:u,handleSubmit:i,setValue:p,values:c}=(0,le.useForm)({initialValues:{clonePath:n?[n]:[],cloneProtocol:a,cloneTool:"git"},async onSubmit(y){let g=e.name,M=Oa.default.join(y.clonePath[0],g);await(0,B.showToast)({title:`Cloning ${e.nameWithOwner} to ${M}`,style:B.Toast.Style.Animated});let m=y.branch?["-b",y.branch]:[],x=(0,Ba.promisify)(wa.execFile),f="gh";if(y.cloneTool==="gh"){let R=await ut();if(!R.available){R.reason==="not-installed"?await(0,le.showFailureToast)(void 0,{title:"GitHub CLI is not installed",message:"Install it with `brew install gh` or visit https://cli.github.com, then try again."}):await(0,le.showFailureToast)(void 0,{title:"GitHub CLI is not authenticated",message:"Run `gh auth login` in your terminal to authenticate, then try again."});return}f=R.executable}try{y.cloneTool==="gh"?await x(f,st(e.nameWithOwner,{gitFlags:m,targetDir:M})):await x("git",Ke(e.nameWithOwner,y.cloneProtocol,{gitFlags:m,targetDir:M})),await(0,B.showToast)({style:B.Toast.Style.Success,title:"Repository cloned successfully",primaryAction:{title:"Open Repository",async onAction(){await x("open",t?["-a",t.path,M]:[M]),await(0,B.closeMainWindow)()}}})}catch(R){if(R instanceof Error&&R.message.includes("Repository not found")){await(0,le.showFailureToast)(R,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS."});return}if(R instanceof Error&&R.message.includes("already exists")){await(0,le.showFailureToast)(R,{title:"The repository already exists",message:"Please choose a different directory to clone the repository."});return}await(0,le.showFailureToast)(R,{title:"Failed cloning repository"})}}});return(0,La.useEffect)(()=>{let y=o?.find(M=>M==="main"),g=o?.find(M=>M==="master");(y||g)&&p("branch",y??g??"")},[o]),(0,$.jsxs)(B.Form,{isLoading:d,navigationTitle:`Clone ${e.nameWithOwner}`,actions:(0,$.jsx)(B.ActionPanel,{children:(0,$.jsx)(B.Action.SubmitForm,{title:"Clone and Open Repository",onSubmit:i})}),children:[(0,$.jsx)(B.Form.Dropdown,{...u.cloneTool,title:"Clone Tool",children:ot.map(y=>(0,$.jsx)(B.Form.Dropdown.Item,{value:y,title:it[y]},y))}),(0,$.jsx)(B.Form.Description,{title:"Clone Location",text:n?`Starts at your Default Clone Path (${n}). Choose another directory to override it for this clone.`:"Choose the directory where the repository should be cloned. Set a Default Clone Path in extension preferences to reuse a directory."}),(0,$.jsx)(B.Form.FilePicker,{...u.clonePath,title:"Clone Path",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,$.jsx)(B.Form.Dropdown,{...u.branch,title:"Branch Name",children:o?.map(y=>(0,$.jsx)(B.Form.Dropdown.Item,{value:y,title:y},y))}),c.cloneTool==="gh"?(0,$.jsx)(B.Form.Description,{title:"Authentication",text:"Cloning uses your existing GitHub CLI (gh) authentication and git protocol configuration. Run `gh auth login` in your terminal if you are not authenticated."}):(0,$.jsx)($.Fragment,{children:(0,$.jsx)(B.Form.Dropdown,{...u.cloneProtocol,title:"Repository Clone Protocol",storeValue:!0,children:ha.map(y=>(0,$.jsx)(B.Form.Dropdown.Item,{value:y,title:va[y]},y))})})]})}var lt=require("fs"),Ot=je(require("path")),j=require("@raycast/api"),qe=require("@raycast/utils"),qa=require("react");var Re=require("react/jsx-runtime");function Bt({repository:e}){let{octokit:r,token:t}=P(),{data:n,isLoading:a}=(0,qe.useCachedPromise)(async i=>(await r.repos.listBranches({owner:i.owner.login,repo:i.name})).data.map(c=>c.name),[e]),{itemProps:o,handleSubmit:d,setValue:u}=(0,qe.useForm)({async onSubmit(i){let p=e.url+"/archive/refs/heads/"+i.branch+".zip";await(0,j.showToast)({title:`Downloading ${e.nameWithOwner}`,style:j.Toast.Style.Animated});try{let c;if(e.isPrivate&&t){let R=`https://api.github.com/repos/${e.owner.login}/${e.name}/zipball/${i.branch}`;c=await fetch(R,{headers:{Authorization:`token ${t}`,Accept:"application/vnd.github.v3+json"},redirect:"follow"})}else c=await fetch(p);if(!c.ok)throw new Error(`HTTP error! status: ${c.status}`);let g=await(await c.blob()).arrayBuffer(),M=new Uint8Array(g),m=`${e.name}-${i.branch.replaceAll("/","-")}.zip`,x=Ot.default.join(i.downloadPath[0],m),f=1;for(;(0,lt.existsSync)(x);)m=`${`${e.name}-${i.branch.replaceAll("/","-")}`} (${f}).zip`,x=Ot.default.join(i.downloadPath[0],m),f++;(0,lt.writeFileSync)(x,M),await(0,j.showToast)({style:j.Toast.Style.Success,title:"Downloaded repository successfully",message:e.name,primaryAction:{title:"Show in Finder",async onAction(){await(0,j.showInFinder)(x)}}})}catch(c){await(0,qe.showFailureToast)(c,{title:"Failed downloading repository",message:c instanceof Error?c.message:"Unknown error"});return}},validation:{downloadPath:i=>{if(!i||i.length===0)return"Please select a download path"},branch:i=>{if(!i||i.trim()==="")return"Please select a branch"}}});return(0,qa.useEffect)(()=>{let i=n?.find(c=>c==="main"),p=n?.find(c=>c==="master");(i||p)&&u("branch",i??p??"")},[n]),(0,Re.jsxs)(j.Form,{isLoading:a,navigationTitle:`Download ${e.nameWithOwner} as ZIP`,actions:(0,Re.jsx)(j.ActionPanel,{children:(0,Re.jsx)(j.Action.SubmitForm,{title:"Download ZIP",onSubmit:d})}),children:[(0,Re.jsx)(j.Form.Description,{title:"ZIP Download",text:"Downloads a branch as a ZIP archive. To create a Git clone, use 'Clone with Options' instead."}),(0,Re.jsx)(j.Form.FilePicker,{...o.downloadPath,title:"ZIP Save Location",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Re.jsx)(j.Form.Dropdown,{...o.branch,title:"Branch Name",children:n?.map(i=>(0,Re.jsx)(j.Form.Dropdown.Item,{value:i,title:i},i))})]})}var Q=require("@raycast/api"),St=require("@raycast/utils"),Vt=require("react");var U=require("@raycast/api"),Va=require("lodash");function ct(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}function Na(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let r=e;throw new Error(`Unknown merge method: ${r}`)}}}function Ye(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:U.Color.Purple},text:"Merged",color:U.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:U.Color.Red},text:"Closed",color:U.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:U.Color.SecondaryText},text:"Draft",color:U.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:U.Color.Orange},text:"In Merge Queue",color:U.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:U.Color.Green},text:"Open",color:U.Color.Green}}function yt(e){return V(e.author)}function Fa(e){let r=e.reviewRequests?.nodes?.map(n=>{let a=n?.requestedReviewer;if(a){let o;"userName"in a&&(o=a.userName),"teamName"in a&&(o=a.teamName);let d;"githubUsername"in a&&(d=a.githubUsername);let u;return"userAvatarURL"in a&&(u=a.userAvatarURL),"teamAvatarURL"in a&&(u=a.teamAvatarURL),{id:"id"in a?a.id:"",...V({name:o,login:d,avatarUrl:u})}}}),t=(0,Va.uniqBy)(e.reviews?.nodes?.map(n=>({id:n?.author?.id,...V(n?.author)})),"id");return[...r??[],...t??[]]}function ka(e){let r=e.comments.totalCount,t=e.reviews?.nodes?.reduce((a,o)=>a+(o?.bodyText===""?0:1),0)??0,n=e.reviewThreads.nodes?.map(a=>a?.comments.totalCount??0).reduce((a,o)=>a+o,0)??0;return r+t+n}function dt(e){let r=ct(e);return r?{icon:U.Icon[r.icon],tooltip:`Checks: ${r.text}`}:null}function ja(e){switch(e){case"added":return{icon:{source:U.Icon.PlusCircle,tintColor:U.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:U.Icon.MinusCircle,tintColor:U.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:U.Icon.ArrowRight,tintColor:U.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:U.Icon.CopyClipboard,tintColor:U.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:U.Icon.Circle,tintColor:U.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:U.Icon.Pencil,tintColor:U.Color.Orange},tooltip:"Changed"};default:return{icon:{source:U.Icon.Pencil,tintColor:U.Color.Orange},tooltip:"Modified"}}}var Lt=400;function za(e){let r=e.split(`
`);return r.length<=Lt?{patch:e,remainingLines:0}:{patch:r.slice(0,Lt).join(`
`),remainingLines:r.length-Lt}}function Ga(e){switch(e){case"REVIEW_REQUIRED":return{icon:{source:U.Icon.Eye,tintColor:U.Color.Yellow},tooltip:"Review required"};case"CHANGES_REQUESTED":return{icon:{source:U.Icon.Pencil,tintColor:U.Color.Orange},tooltip:"Changes requested"};case"APPROVED":return{icon:{source:U.Icon.CheckCircle,tintColor:U.Color.Green},tooltip:"Approved"};default:return null}}var Ha=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],$a="sort:updated-desc";function ce(e){return[...new Map(e.map(r=>[r.id,r])).values()]}function Qa(e){return e?.filter(r=>typeof r=="object"&&r!==null&&"id"in r)??[]}function te(e,r,{suffix:t="s",withNumber:n=!1}={}){let a=`${r}${e!==1?t:""}`;return n?`${e} ${a}`:a}var ye=require("date-fns"),qt=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],Wa=qt[0].value,Ka=e=>{let r=new Date,t,n=e.match(/sort:top created:>=(\d+)([dwmy])/);if(!n)return e;let a=parseInt(n[1],10);switch(n[2]){case"d":t=(0,ye.subDays)(r,a);break;case"w":t=(0,ye.subWeeks)(r,a);break;case"m":t=(0,ye.subMonths)(r,a);break;case"y":t=(0,ye.subYears)(r,a);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,ye.format)(t,"yyyy-MM-dd")}`};var J=require("@raycast/api"),Xa=require("date-fns");var X=require("@raycast/api"),de=require("react/jsx-runtime"),xe=({sortQuery:e,setSortQuery:r,data:t})=>r?(0,de.jsxs)(X.ActionPanel.Submenu,{title:"Sort by",icon:X.Icon.ArrowUp,shortcut:X.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:n})=>!n.startsWith("sort:reaction")).map(({title:n,value:a})=>(0,de.jsx)(Ya,{title:n,value:a,sortQuery:e??"",setSortQuery:r},a||"relevance")),t.some(({value:n})=>n.startsWith("sort:reaction"))&&(0,de.jsx)(X.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:n})=>n.startsWith("sort:reaction")).map(({title:n,value:a})=>(0,de.jsx)(Ya,{title:n,value:a,sortQuery:e??"",setSortQuery:r},a))})]}):(0,de.jsx)(de.Fragment,{}),Ya=({title:e,value:r,sortQuery:t,setSortQuery:n})=>(0,de.jsx)(X.Action,{title:e,icon:t===r?{source:X.Icon.CheckCircle,tintColor:X.Color.Green}:X.Icon.Circle,onAction:()=>n(r)});var Te=require("react/jsx-runtime");function uo(e){let r=e.category?.name?`Category: ${e.category?.name}`:"Unknown",t=e.category?.emojiHTML;if(!t)return{value:{source:e.repository?.owner?.avatarUrl},tooltip:r};let a=(()=>{let o=/fallback-src="(.*)"/,d=t.match(o);if(d)return d[1]})();return a&&{value:{source:a},tooltip:r}}function Za(e){let r=e.discussion,t=V(r.author);return(0,Te.jsx)(J.List.Item,{icon:uo(r),title:r.title,subtitle:r.repository?.nameWithOwner,accessories:[{icon:r.answer?{source:J.Icon.Checkmark,tintColor:J.Color.Green}:void 0,tooltip:r.answer?"Answered":void 0},{icon:J.Icon.ArrowUp,text:`${r.upvoteCount}`,tooltip:`${r.upvoteCount} Upvotes`},{text:r.comments?`${r.comments.totalCount}`:void 0,icon:r.comments?J.Icon.SpeechBubble:void 0,tooltip:r.comments?`Comments: ${r.comments.totalCount}`:void 0},...r.publishedAt?[{date:new Date(r.publishedAt),tooltip:(0,Xa.format)(new Date(r.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:t.icon,tooltip:t.text}],actions:(0,Te.jsxs)(J.ActionPanel,{children:[(0,Te.jsx)(J.Action.OpenInBrowser,{url:r.url}),(0,Te.jsx)(J.ActionPanel.Section,{children:(0,Te.jsx)(xe,{data:qt,...e})})]})})}var ae=require("react/jsx-runtime"),po=20;function lo(e){return(0,ae.jsxs)(Q.List.Dropdown,{tooltip:"Filter",value:e.value,onChange:e.onChange,children:[(0,ae.jsx)(Q.List.Dropdown.Item,{value:"",title:"All",icon:Q.Icon.SpeechBubble}),(0,ae.jsx)(Q.List.Dropdown.Item,{value:"answered",title:"Answered",icon:{source:Q.Icon.Checkmark,tintColor:Q.Color.Green}}),(0,ae.jsx)(Q.List.Dropdown.Item,{value:"unanswered",title:"Unanswered",icon:Q.Icon.Circle}),(0,ae.jsx)(Q.List.Dropdown.Item,{value:"locked",title:"Locked",icon:Q.Icon.Lock}),(0,ae.jsx)(Q.List.Dropdown.Item,{value:"unlocked",title:"Unlocked",icon:Q.Icon.LockUnlocked})]})}function Ja(e){let{github:r}=P(),[t,n]=(0,Vt.useState)(""),[a,o]=(0,Vt.useState)(""),[d,u]=(0,St.useCachedState)("sort-query",Wa,{cacheNamespace:"github-repo-discussion"}),i=a.length>0?`is:${a}`:"",p=e.repository&&e.repository.length>0?`repo:${e.repository}`:"",{data:c,isLoading:y,pagination:g}=(0,St.useCachedPromise)((m,x,f)=>async R=>{let v=await r.searchDiscussions({query:`${p} ${x} ${Ka(f)} ${m}`.replace(/\s+/g," ").trim(),numberOfItems:po,after:R.page>0?R.cursor:void 0});return{data:v.searchDiscussions.nodes?.map(A=>A)??[],hasMore:v.searchDiscussions.pageInfo.hasNextPage,cursor:v.searchDiscussions.pageInfo.endCursor??void 0}},[t,i,d]),M=ce(c??[]);return(0,ae.jsx)(Q.List,{isLoading:y,onSearchTextChange:n,navigationTitle:e.repository,throttle:!0,pagination:g,searchBarAccessory:(0,ae.jsx)(lo,{value:a,onChange:o}),children:(0,ae.jsx)(Q.List.Section,{title:"Discussions",subtitle:`${M.length}`,children:M.map(m=>(0,ae.jsx)(Za,{discussion:m,sortQuery:d,setSortQuery:u},m.id))})})}var se=require("@raycast/api"),Je=require("@raycast/utils"),ur=require("react");var Ae=require("@raycast/api");function bt(e){return e.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:Ae.Color.SecondaryText},text:"Closed as not planned",color:Ae.Color.Purple}:e.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:Ae.Color.Purple},text:"Closed as completed",color:Ae.Color.Purple}:e.closed?{icon:{source:"issue-closed.svg",tintColor:Ae.Color.Purple},text:"Closed",color:Ae.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:Ae.Color.Green},text:"Open",color:Ae.Color.Green}}function It(e){return V(e.author)}var er=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],tr="sort:updated-desc",co=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,yo=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,So=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function ar(e,r){let t=e.match(yo);if(t)return{owner:t[1],name:t[2],issueNumber:Number.parseInt(t[3],10)};let n=e.match(co),a=r?.replace(/^repo:/,""),o=n?`${n[1]}/${n[2]}`:a?.includes("/")?a:null;if(!o)return null;let u=e.replace(So," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??e.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!u)return null;let[i,p]=o.split("/");return!i||!p?null:{owner:i,name:p,issueNumber:Number.parseInt(u[1],10)}}function rr(e){return e.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var Ee=require("@raycast/api"),sr=require("date-fns");var l=require("@raycast/api"),gt=require("@raycast/utils"),Mt=require("react");var nr=require("@raycast/utils");function Pe(){let{github:e}=P(),{data:r}=(0,nr.useCachedPromise)(async()=>(await e.getViewer()).viewer);return r}var C=require("react/jsx-runtime");function Xe({issue:e,mutateList:r,mutateDetail:t,children:n,setSortQuery:a,sortQuery:o}){let{github:d}=P(),u=Pe();async function i(){r&&await r(),t&&await t()}async function p(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Reopening issue #${e.number}`}),await d.reopenIssue({nodeId:e.id}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} is now open`})}catch(A){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed reopening issue",message:D(A)})}}async function c(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as completed`}),await d.closeIssue({nodeId:e.id,stateReason:"COMPLETED"}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as completed`})}catch(A){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as completed",message:D(A)})}}async function y(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Closing issue #${e.number} as not planned`}),await d.closeIssue({nodeId:e.id,stateReason:"NOT_PLANNED"}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:`Issue #${e.number} closed as not planned`})}catch(A){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed closing issue as not planned",message:D(A)})}}async function g(A){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Assigning to me"});let w=e.assignees.nodes?.filter(_=>!!_).map(_=>_?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:[...w,A]}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Assigned to me"})}catch(w){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed assigning to me",message:D(w)})}}async function M(A){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Un-assigning from me"});let w=e.assignees.nodes?.filter(_=>!!_).map(_=>_?.id)??[];await d.changeIssueAssignees({issueId:e.id,assigneeIds:w?.filter(_=>_!==A)}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Un-assigned from me"})}catch(w){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed un-assigning from me",message:D(w)})}}async function m(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:`Creating branch for issue #${e.number}`});let A=e.repository.defaultBranchRef?.target?.oid;if(!A)throw new Error("Repository default branch commit SHA is unavailable");let _=(await d.createLinkedBranch({input:{issueId:e.id,oid:A}})).createLinkedBranch?.linkedBranch?.ref?.name;await i(),_&&await(0,l.showToast)({style:l.Toast.Style.Success,title:`${_} is created`,primaryAction:{title:"Copy Branch Name",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(_)}})}catch(A){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed creating a branch",message:D(A)})}}async function x(A,w){if(await(0,l.confirmAlert)({icon:l.Icon.Trash,title:"Delete the branch",message:`${w} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:l.Alert.ActionStyle.Destructive}}))try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Deleting a branch"}),await d.deleteLinkedBranch({input:{linkedBranchId:A}}),await i(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Deleted the branch"})}catch(_){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed deleting the branch",message:D(_)})}}let f=V(u),R=e.assignees.nodes?.some(A=>A?.isViewer),v=e.linkedBranches?.nodes?.length?e.linkedBranches.nodes[0]:null;return(0,C.jsxs)(l.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[n,(0,C.jsx)(l.Action.OpenInBrowser,{url:e.url}),(0,C.jsxs)(l.ActionPanel.Section,{children:[u?(0,C.jsx)(l.Action,{title:R?"Unassign from Me":"Assign to Me",icon:f.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>R?M(u.id):g(u.id)}):null,(0,C.jsx)(bo,{issue:e,mutate:i}),(0,C.jsx)(Io,{issue:e,mutate:i}),v?null:(0,C.jsx)(l.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>m()}),(0,C.jsx)(go,{issue:e,mutate:i})]}),(0,C.jsx)(l.ActionPanel.Section,{children:e.closed?(0,C.jsx)(l.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:l.Color.Green},onAction:p}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(l.Action,{title:"Close Issue as Completed",style:l.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:l.Color.Red},onAction:c}),(0,C.jsx)(l.Action,{title:"Close Issue as Not Planned",style:l.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:l.Color.Red},onAction:y}),v?(0,C.jsx)(l.Action,{title:"Delete Issue Branch",style:l.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:l.Color.Red},onAction:()=>x(v?.id||"",v.ref?.name??"")}):null]})}),(0,C.jsxs)(l.ActionPanel.Section,{children:[(0,C.jsx)(l.Action.CopyToClipboard,{content:e.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,C.jsx)(l.Action.CopyToClipboard,{content:e.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,C.jsx)(l.Action.CopyToClipboard,{content:e.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,C.jsx)(l.Action.CopyToClipboard,{content:`[${e.title}](${e.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),v?.ref?.name?(0,C.jsx)(l.Action.CopyToClipboard,{content:v.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,C.jsxs)(l.ActionPanel.Section,{children:[(0,C.jsx)(xe,{data:er,sortQuery:o,setSortQuery:a}),(0,C.jsx)(l.Action,{icon:l.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:l.Keyboard.Shortcut.Common.Refresh})]})]})}function bo({issue:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Mt.useState)(!1),{data:o,isLoading:d}=(0,gt.useCachedPromise)(async i=>t.repositoryCollaboratorsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:n});async function u({id:i,text:p}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding assignee",message:p});let c=o?.repository?.issue?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changeIssueAssignees({issueId:e.id,assigneeIds:[...c,i]}),await r(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added assignee",message:p})}catch(c){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding assignee",message:D(c)})}}return(0,C.jsx)(l.ActionPanel.Submenu,{title:"Add Assignee",icon:l.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:d?(0,C.jsx)(l.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let p=V(i);return(0,C.jsx)(l.Action,{title:p.text,icon:p.icon,onAction:()=>u({id:i.id,text:p.text})},i.id)})})}function Io({issue:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Mt.useState)(!1),{data:o,isLoading:d}=(0,gt.useCachedPromise)(async i=>t.repositoryProjectsForIssues({owner:i.repository.owner.login,name:i.repository.name,issueNumber:i.number}),[e],{execute:n});async function u({id:i,text:p}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Adding to project",message:p}),await t.addIssueToProject({issueId:e.id,projectId:i}),await r(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Added to project",message:p})}catch(c){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed adding to project",message:D(c)})}}return(0,C.jsx)(l.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:d?(0,C.jsx)(l.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(i=>i?(0,C.jsx)(l.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function go({issue:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Mt.useState)(!1),{data:o,isLoading:d}=(0,gt.useCachedPromise)(async p=>t.milestonesForRepository({owner:p.repository.owner.login,name:p.repository.name}),[e],{execute:n});async function u(){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Removing milestone"}),await t.changeIssueMilestone({issueId:e.id,milestoneId:null}),await r(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Removed milestone"})}catch(p){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed removing milestone",message:D(p)})}}async function i({id:p,text:c}){try{await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Setting milestone",message:c}),await t.changeIssueMilestone({issueId:e.id,milestoneId:p}),await r(),await(0,l.showToast)({style:l.Toast.Style.Success,title:"Milestone set",message:c})}catch(y){await(0,l.showToast)({style:l.Toast.Style.Failure,title:"Failed setting milestone",message:D(y)})}}return(0,C.jsx)(l.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:l.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:d?(0,C.jsx)(l.Action,{title:"Loading\u2026"}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(l.Action,{title:"No Milestone",onAction:()=>u()}),o?.repository?.milestones?.nodes?.map(p=>p?(0,C.jsx)(l.Action,{title:p.title,onAction:()=>i({id:p.id,text:p.title}),autoFocus:e.milestone?.id===p.id},p.id):null)]})})}var z=require("@raycast/api"),or=require("@raycast/utils"),ir=require("date-fns");var G=require("react/jsx-runtime");function Nt({initialIssue:e,mutateList:r}){let{github:t}=P(),n=Pe(),{data:a,isLoading:o,mutate:d}=(0,or.useCachedPromise)(async y=>(await t.issueDetails({nodeId:y})).node,[e.id],{initialData:e}),u=`# ${a.title}`;a?.body&&(u+=`

${a.body}`);let i=bt(a),p=It(a),c=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,G.jsx)(z.Detail,{isLoading:o,markdown:u,navigationTitle:`#${a.number}`,metadata:(0,G.jsxs)(z.Detail.Metadata,{children:[(0,G.jsx)(z.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,G.jsx)(z.Detail.Metadata.TagList,{title:"Status",children:(0,G.jsx)(z.Detail.Metadata.TagList.Item,{...i})}),c?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:z.Color.PrimaryText},text:c}):null,a.updatedAt?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Updated",text:(0,ir.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,G.jsx)(z.Detail.Metadata.Label,{title:"Author",...p}),a.assignees&&a.assignees.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:te(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(y=>{if(!y)return null;let g=V(y);return(0,G.jsx)(z.Detail.Metadata.TagList.Item,{...g},y.id)})}):null,a.labels&&a.labels.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:te(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(y=>y?(0,G.jsx)(z.Detail.Metadata.TagList.Item,{text:y.name,color:y.color},y.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,G.jsx)(z.Detail.Metadata.TagList,{title:te(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(y=>y?(0,G.jsx)(z.Detail.Metadata.TagList.Item,{text:y.title},y.id):null)}):null,a.milestone?(0,G.jsx)(z.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,G.jsx)(Xe,{issue:a,viewer:n,mutateList:r,mutateDetail:d})})}var Ze=require("react/jsx-runtime");function Ft({issue:e,viewer:r,mutateList:t,sortQuery:n,setSortQuery:a}){let o=new Date(e.updatedAt),d=It(e),u=bt(e),i=[{date:o,tooltip:`Updated: ${(0,sr.format)(o,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:d.icon,tooltip:`Author: ${d.text}`}];e.comments.totalCount>0&&i.unshift({text:`${e.comments.totalCount}`,icon:Ee.Icon.Bubble}),e.linkedBranches?.nodes?.length&&i.unshift({icon:{source:"branch.svg",tintColor:Ee.Color.SecondaryText},tooltip:e.linkedBranches.nodes[0]?.ref?.name});let p=[`${e.number}`];return e.author?.login&&p.push(e.author.login),(0,Ze.jsx)(Ee.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:u.icon,tooltip:`Status: ${u.text}`},keywords:p,accessories:i,actions:(0,Ze.jsx)(Xe,{issue:e,mutateList:t,viewer:r,sortQuery:n,setSortQuery:a,children:(0,Ze.jsx)(Ee.Action.Push,{title:"Show Details",icon:Ee.Icon.Sidebar,target:(0,Ze.jsx)(Nt,{initialIssue:e,viewer:r,mutateList:t})})})},e.id)}var Se=require("react/jsx-runtime"),Mo=20;function mo(e){return(0,Se.jsxs)(se.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,Se.jsx)(se.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"issue-open.svg",tintColor:se.Color.Green}}),(0,Se.jsx)(se.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"issue-closed.svg",tintColor:se.Color.Purple}}),(0,Se.jsx)(se.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"issue-open.svg",tintColor:se.Color.PrimaryText}})]})}function pr(e){let{github:r}=P(),[t,n]=(0,ur.useState)(""),[a,o]=(0,Je.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-issue"}),[d,u]=(0,Je.useCachedState)("sort-query",tr,{cacheNamespace:"github-repo-issue"}),i=e.repo&&e.repo.length>0?`repo:${e.repo}`:"",{data:p,isLoading:c,mutate:y,pagination:g}=(0,Je.useCachedPromise)((m,x,f)=>async R=>{let v=f==="all"?"":`is:${f}`,A=ar(m,e.repo);if(A&&R.page===0)try{let ge=(await r.issueByNumber(A)).repository?.issue,Me=f==="all"||(f==="closed"?ge?.closed:!ge?.closed);if(ge&&Me)return{data:[ge],hasMore:!1}}catch{}let w=await r.searchIssues({query:`is:issue ${v} ${x} ${i} ${rr(m)}`.replace(/\s+/g," ").trim(),numberOfItems:Mo,after:R.page>0?R.cursor:void 0});return{data:w.search.nodes?.map(_=>_)??[],hasMore:w.search.pageInfo.hasNextPage,cursor:w.search.pageInfo.endCursor??void 0}},[t,d,a]),M=ce(p??[]);return(0,Se.jsx)(se.List,{isLoading:c,onSearchTextChange:n,navigationTitle:e.repo,searchBarPlaceholder:"Filter by title or #123",throttle:!0,pagination:g,searchBarAccessory:(0,Se.jsx)(mo,{value:a,onChange:o}),children:(0,Se.jsx)(se.List.Section,{title:"Issues",subtitle:`${M.length}`,children:M.map(m=>(0,Se.jsx)(Ft,{issue:m,mutateList:y,sortQuery:d,setSortQuery:u},m.id))})})}var Y=require("@raycast/api"),at=require("@raycast/utils"),mr=require("react");var ee=require("@raycast/api"),Qt=require("date-fns"),Mr=require("react");var s=require("@raycast/api"),Ne=require("@raycast/utils"),Ve=require("react");var q=require("@raycast/api"),mt=require("@raycast/utils");var be=require("react/jsx-runtime");function kt({pullRequest:e,mutate:r}){let{github:t}=P(),{pop:n}=(0,q.useNavigation)(),{handleSubmit:a,itemProps:o}=(0,mt.useForm)({async onSubmit(d){try{await(0,q.showToast)({style:q.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:d.comment,event:d.event}),await r(),n(),await(0,q.showToast)({style:q.Toast.Style.Success,title:"Review added"})}catch(u){await(0,q.showToast)({style:q.Toast.Style.Failure,title:"Failed to add review",message:D(u)})}},validation:{comment:mt.FormValidation.Required}});return(0,be.jsxs)(q.Form,{actions:(0,be.jsx)(q.ActionPanel,{children:(0,be.jsx)(q.Action.SubmitForm,{title:"Submit",icon:q.Icon.Plus,onSubmit:a})}),children:[(0,be.jsx)(q.Form.TextArea,{...o.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,be.jsxs)(q.Form.Dropdown,{...o.event,title:"Review Type",children:[(0,be.jsx)(q.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,be.jsx)(q.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,be.jsx)(q.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var lr=require("node:child_process"),jt=require("node:fs"),cr=je(require("node:path")),yr=require("node:util"),h=require("@raycast/api"),we=require("@raycast/utils");var Ce=require("react/jsx-runtime");function Rt(e){return{title:"Copy Error",onAction:()=>h.Clipboard.copy(e)}}function zt({pullRequest:e}){let{repositoryCloneProtocol:r}=(0,h.getPreferenceValues)(),{itemProps:t,handleSubmit:n}=(0,we.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(a){let o=e.repository.name,d=e.repository.nameWithOwner,u=cr.default.join(a.clonePath[0],o),i=(0,yr.promisify)(lr.execFile);try{await(0,h.showToast)({title:`Checking out PR #${e.number}`,style:h.Toast.Style.Animated});let p;if(a.checkoutTool==="gh"){let c=await ut();if(!c.available){let y=c.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,we.showFailureToast)(y,{title:c.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:Rt(y)});return}(0,jt.existsSync)(u)||(await(0,h.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:h.Toast.Style.Animated}),await i(c.executable,st(d,{targetDir:u}))),await(0,h.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:h.Toast.Style.Animated}),await i(c.executable,["pr","checkout",String(e.number),"--repo",d],{cwd:u}),p=`Checked out PR #${e.number} in ${o}`}else{(0,jt.existsSync)(u)||(await(0,h.showToast)({title:`Cloning ${d}`,message:`to ${u}`,style:h.Toast.Style.Animated}),await i("git",Ke(d,r,{targetDir:u}))),await(0,h.showToast)({title:`Checking out PR #${e.number}`,message:`in ${u}`,style:h.Toast.Style.Animated});let c=pt(d,r);await i("git",["fetch",c,`refs/pull/${e.number}/head`],{cwd:u}),await i("git",["switch","--detach","FETCH_HEAD"],{cwd:u}),p=`Checked out PR #${e.number} (detached HEAD)`}await(0,h.open)(u),await(0,h.popToRoot)(),await(0,h.showHUD)(p)}catch(p){let c=p instanceof Error?p.message:String(p);if(c.includes("Repository not found")){await(0,we.showFailureToast)(p,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:Rt(c)});return}if(c.includes("already exists")){await(0,we.showFailureToast)(p,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:Rt(c)});return}await(0,we.showFailureToast)(p,{title:"Failed checking out pull request",primaryAction:Rt(c)})}}});return(0,Ce.jsxs)(h.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,Ce.jsx)(h.ActionPanel,{children:(0,Ce.jsx)(h.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:n})}),children:[(0,Ce.jsx)(h.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,Ce.jsx)(h.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,Ce.jsx)(h.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:ot.map(a=>(0,Ce.jsx)(h.Form.Dropdown.Item,{value:a,title:it[a]},a))})]})}var W=require("@raycast/api"),dr=require("@raycast/utils"),At=require("date-fns");var re=require("react/jsx-runtime");function Gt({pullRequest:e}){let{github:r}=P(),{data:t,isLoading:n,pagination:a}=(0,dr.useCachedPromise)(d=>async({cursor:u})=>{let p=(await r.pullRequestCommits({nodeId:d.id,numberOfItems:25,before:u})).node,c=p.commits.nodes?.filter(y=>y!=null)??[];return c.sort((y,g)=>{let M=y.commit.authoredDate,m=g.commit.authoredDate;return(0,At.compareDesc)(new Date(M),new Date(m))}),{data:c,hasMore:p.commits.pageInfo.hasPreviousPage,cursor:p.commits.pageInfo.startCursor??void 0}},[e]),o=[...new Map((t??[]).map(d=>[d.commit.id,d])).values()];return(0,re.jsx)(W.List,{navigationTitle:`#${e.number} Commits`,isLoading:n,pagination:a,children:o.map(d=>{let u=d.commit,i=new Date(u.authoredDate),p=[{date:i,tooltip:(0,At.format)(i,"EEEE d MMMM yyyy 'at' HH:mm")}];if(u.statusCheckRollup?.state){let y=dt(u.statusCheckRollup.state);y&&p.unshift(y)}let c;if(u.author){let y={source:u.author.avatarUrl,mask:W.Image.Mask.Circle};c=u.author.name?{value:y,tooltip:u.author.name}:y}return(0,re.jsx)(W.List.Item,{title:u.message,subtitle:{value:u.abbreviatedOid,tooltip:u.oid},accessories:p,...c?{icon:c}:{},actions:(0,re.jsxs)(W.ActionPanel,{children:[(0,re.jsx)(W.Action.OpenInBrowser,{title:"Open Commit in Browser",url:u.url}),(0,re.jsx)(W.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:u.treeUrl}),(0,re.jsxs)(W.ActionPanel.Section,{children:[(0,re.jsx)(W.Action.CopyToClipboard,{content:u.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,re.jsx)(W.Action.CopyToClipboard,{content:u.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,re.jsx)(W.Action.CopyToClipboard,{content:u.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,re.jsx)(W.Action.CopyToClipboard,{content:u.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},u.id)})})}var br=require("node:crypto"),N=require("@raycast/api"),Pt=require("@raycast/utils");var K=require("react/jsx-runtime"),Sr=100,Ro=4;function Ht({pullRequest:e}){let{octokit:r}=P(),{data:t,isLoading:n,pagination:a}=(0,Pt.useCachedPromise)((u,i,p)=>async({page:c})=>{let{data:y}=await r.pulls.listFiles({owner:u,repo:i,pull_number:p,per_page:Sr,page:c+1});return{data:y,hasMore:y.length===Sr}},[e.repository.owner.login,e.repository.name,e.number],{async onError(u){await(0,Pt.showFailureToast)(u,{title:"Failed loading changed files"})}}),o=t??[],d="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,K.jsxs)(N.List,{isLoading:n,isShowingDetail:n||o.length>0,pagination:a,navigationTitle:`#${e.number} Diff`,children:[(0,K.jsx)(N.List.Section,{title:te(o.length,"file",{withNumber:!0}),subtitle:d,children:o.map(u=>{let i=ja(u.status);return(0,K.jsx)(N.List.Item,{title:u.filename,icon:{value:i.icon,tooltip:i.tooltip},subtitle:u.previous_filename?{value:u.previous_filename,tooltip:`${u.previous_filename} \u2192 ${u.filename}`}:void 0,accessories:[{text:{value:`+${u.additions}`,color:N.Color.Green}},{text:{value:`\u2212${u.deletions}`,color:N.Color.Red}}],detail:(0,K.jsx)(N.List.Item.Detail,{markdown:Ao(u)}),actions:(0,K.jsxs)(N.ActionPanel,{title:u.filename,children:[(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${Eo(u.filename)}`}),(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,K.jsxs)(N.ActionPanel.Section,{children:[(0,K.jsx)(N.Action.CopyToClipboard,{content:u.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),u.patch?(0,K.jsx)(N.Action.CopyToClipboard,{content:u.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},u.sha+u.filename)})}),(0,K.jsx)(N.List.EmptyView,{icon:N.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,K.jsx)(N.ActionPanel,{children:(0,K.jsx)(N.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function Ao(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:r,remainingLines:t}=za(e.patch),n=Po(r),a=`${n}diff
${r}
${n}`;return t===0?a:`${a}

_\u2026 truncated, ${te(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Po(e){let r=0;for(let[t]of e.matchAll(/`+/g))r=Math.max(r,t.length);return"`".repeat(Math.max(Ro,r+1))}function Eo(e){return(0,br.createHash)("sha256").update(e).digest("hex")}var I=require("react/jsx-runtime");function et({pullRequest:e,viewer:r,mutateList:t,mutateDetail:n,children:a,sortQuery:o,setSortQuery:d}){let{github:u}=P();async function i(){t&&await t(),n&&await n()}async function p(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await u.reopenPullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed reopening pull request",message:D(O)})}}async function c(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await u.markPullRequestReadyForReview({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:D(O)})}}async function y(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await u.closePullRequest({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed closing pull request",message:D(O)})}}async function g(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await u.mergePullRequest({nodeId:e.id,method:O}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(ie){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed merging pull request",message:D(ie)})}}async function M(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await u.addPullRequestToMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:D(O)})}}async function m(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await u.removePullRequestFromMergeQueue({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:D(O)})}}async function x(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await u.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:O}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(ie){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed enabling auto-merge",message:D(ie)})}}async function f(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await u.disablePullRequestAutoMerge({nodeId:e.id}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(O){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed disabling auto-merge",message:D(O)})}}async function R(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Assigning to me"});let ie=e.assignees.nodes?.filter(me=>!!me).map(me=>me?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...ie,O]}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Assigned to me"})}catch(ie){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed assigning to me",message:D(ie)})}}async function v(O){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Un-assigning from me"});let ie=e.assignees.nodes?.filter(me=>!!me).map(me=>me?.id)??[];await u.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:ie?.filter(me=>me!==O)}),await i(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Un-assigned from me"})}catch(ie){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed un-assigning from me",message:D(ie)})}}let A=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",w=!e.closed&&!e.merged,_=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===r?.login:!1,ge=w&&e.isDraft&&_,Me=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),he=w&&e.repository.autoMergeAllowed,F=A||he,ve=V(r),Le=e.assignees.nodes?.some(O=>O?.isViewer),{isOpenInBrowser:xr}=(0,s.getPreferenceValues)(),ea=(0,I.jsx)(s.Action.OpenInBrowser,{url:e.permalink}),[Ur,hr]=xr?[ea,a]:[a,ea];return(0,I.jsxs)(s.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[Ur,hr,(0,I.jsx)(s.Action.Push,{icon:s.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,I.jsx)(kt,{pullRequest:e,mutate:i})}),(0,I.jsx)(s.Action.Push,{icon:{source:"commit.svg",tintColor:s.Color.PrimaryText},title:"See Commits",shortcut:s.Keyboard.Shortcut.Common.Copy,target:(0,I.jsx)(Gt,{pullRequest:e})}),(0,I.jsx)(s.Action.Push,{icon:s.Icon.CodeBlock,title:"View Diff",shortcut:s.Keyboard.Shortcut.Common.RemoveAll,target:(0,I.jsx)(Ht,{pullRequest:e})}),(0,I.jsx)(s.Action.Push,{icon:s.Icon.Download,title:"Checkout Pull Request",shortcut:s.Keyboard.Shortcut.Common.OpenWith,target:(0,I.jsx)(zt,{pullRequest:e})}),F&&(0,I.jsxs)(s.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,I.jsx)(I.Fragment,{children:e.isInMergeQueue?(0,I.jsx)(s.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>m()}):A?(0,I.jsx)(s.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>M()}):null}):A?(0,I.jsxs)(I.Fragment,{children:[e.repository.mergeCommitAllowed?(0,I.jsx)(s.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>g("MERGE")}):null,e.repository.squashMergeAllowed?(0,I.jsx)(s.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>g("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,I.jsx)(s.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>g("REBASE")}):null]}):null,he&&!e.autoMergeRequest&&Me.length===1&&(0,I.jsx)(s.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>x(Me[0])}),he&&!e.autoMergeRequest&&Me.length>1&&(0,I.jsx)(s.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},children:Me.map(O=>(0,I.jsx)(s.Action,{title:Na(O),onAction:()=>x(O)},O))}),w&&e.autoMergeRequest&&(0,I.jsx)(s.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:s.Color.PrimaryText},onAction:()=>f()})]}),(0,I.jsxs)(s.ActionPanel.Section,{children:[(0,I.jsx)(Co,{pullRequest:e,mutate:i}),r?(0,I.jsx)(s.Action,{title:Le?"Unassign from Me":"Assign to Me",icon:ve.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>Le?v(r.id):R(r.id)}):null,(0,I.jsx)(fo,{pullRequest:e,mutate:i}),(0,I.jsx)(Do,{pullRequest:e,mutate:i}),(0,I.jsx)(xo,{pullRequest:e,mutate:i}),(0,I.jsx)(Uo,{pullRequest:e,mutate:i})]}),(0,I.jsxs)(s.ActionPanel.Section,{children:[ge?(0,I.jsx)(s.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>c()}):null,e.closed&&!e.merged?(0,I.jsx)(s.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:s.Color.PrimaryText},onAction:()=>p()}):null,e.closed?null:(0,I.jsx)(s.Action,{title:"Close Pull Request",style:s.Action.Style.Destructive,icon:s.Icon.XMarkCircle,onAction:()=>y()})]}),(0,I.jsxs)(s.ActionPanel.Section,{children:[(0,I.jsx)(s.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,I.jsx)(s.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,I.jsx)(s.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,I.jsx)(s.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,I.jsx)(s.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,I.jsxs)(s.ActionPanel.Section,{children:[(0,I.jsx)(xe,{data:Ha,sortQuery:o,setSortQuery:d}),(0,I.jsx)(s.Action,{icon:s.Icon.ArrowClockwise,title:"Refresh",onAction:i,shortcut:s.Keyboard.Shortcut.Common.Refresh})]})]})}function Co({pullRequest:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Ve.useState)(!1),[o,d]=(0,Ve.useState)(""),{data:u,isLoading:i}=(0,Ne.useCachedPromise)(async(c,y)=>t.repositoryCollaboratorsForPullRequests({owner:c.repository.owner.login,name:c.repository.name,pullRequestNumber:c.number,searchQuery:y}),[e,o],{execute:n});async function p({id:c,text:y}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Requesting review",message:y}),await t.requestReview({pullRequestId:e.id,collaboratorId:c}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Requested review",message:y})}catch(g){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed requesting review",message:D(g)})}}return(0,I.jsx)(s.ActionPanel.Submenu,{title:"Request Review",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>a(!0),onSearchTextChange:d,isLoading:i,children:u?.repository?.collaborators?.nodes?.filter(c=>!c?.isViewer).map(c=>{if(!c)return null;let y=V(c);return(0,I.jsx)(s.Action,{title:y.text,icon:y.icon,onAction:()=>p({id:c.id,text:y.text})},c.id)})})}function fo({pullRequest:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Ve.useState)(!1),{data:o,isLoading:d}=(0,Ne.useCachedPromise)(async i=>t.repositoryCollaboratorsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:n});async function u({id:i,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding assignee",message:p});let c=o?.repository?.pullRequest?.assignees.nodes?.filter(y=>!!y).map(y=>y?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...c,i]}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added assignee",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding assignee",message:D(c)})}}return(0,I.jsx)(s.ActionPanel.Submenu,{title:"Add Assignee",icon:s.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:d?(0,I.jsx)(s.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(i=>{if(!i)return null;let p=V(i);return(0,I.jsx)(s.Action,{title:p.text,icon:p.icon,onAction:()=>u({id:i.id,text:p.text})},i.id)})})}function Do({pullRequest:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Ve.useState)(!1),{data:o,isLoading:d}=(0,Ne.useCachedPromise)(async i=>t.repositoryProjectsForPullRequests({owner:i.repository.owner.login,name:i.repository.name,pullRequestNumber:i.number}),[e],{execute:n});async function u({id:i,text:p}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to project",message:p}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:i}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Added to project",message:p})}catch(c){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed adding to project",message:D(c)})}}return(0,I.jsx)(s.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:d?(0,I.jsx)(s.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(i=>i?(0,I.jsx)(s.Action,{title:i.title,onAction:()=>u({id:i.id,text:i.title})},i.id):null)})}function xo({pullRequest:e,mutate:r}){let{github:t}=P(),[n,a]=(0,Ve.useState)(!1),{data:o,isLoading:d}=(0,Ne.useCachedPromise)(async p=>t.milestonesForRepository({owner:p.repository.owner.login,name:p.repository.name}),[e],{execute:n});async function u(){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Removed milestone"})}catch(p){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed removing milestone",message:D(p)})}}async function i({id:p,text:c}){try{await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Setting milestone",message:c}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:p}),await r(),await(0,s.showToast)({style:s.Toast.Style.Success,title:"Milestone set",message:c})}catch(y){await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Failed setting milestone",message:D(y)})}}return(0,I.jsx)(s.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:s.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:d?(0,I.jsx)(s.Action,{title:"Loading\u2026"}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(s.Action,{title:"No Milestone",onAction:()=>u()}),o?.repository?.milestones?.nodes?.map(p=>p?(0,I.jsx)(s.Action,{title:p.title,onAction:()=>i({id:p.id,text:p.title}),autoFocus:e.milestone?.id===p.id},p.id):null)]})})}function Uo({pullRequest:e}){let{github:r}=P(),{data:t,isLoading:n}=(0,Ne.useCachedPromise)(async a=>{let u=(await r.commentsForPullRequest({owner:a.repository.owner.login,name:a.repository.name,number:a.number}))?.repository?.pullRequest?.comments.nodes?.filter(c=>c?.author?.login==="vercel");return u?.length?u.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,I.jsx)(I.Fragment,{children:n?(0,I.jsx)(s.Action,{title:"Loading\u2026"}):t&&(0,I.jsx)(s.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:s.Color.PrimaryText}})})}var T=require("@raycast/api"),Ir=require("@raycast/utils"),gr=require("date-fns");var L=require("react/jsx-runtime");function $t({initialPullRequest:e,mutateList:r}){let{github:t}=P(),n=Pe(),{data:a,isLoading:o,mutate:d}=(0,Ir.useCachedPromise)(async g=>(await t.pullRequestDetails({nodeId:g})).node,[e.id],{initialData:e}),u=`# ${a.title}`;a?.body&&(u+=`

${a.body}`);let i=Ye(a),p=ct(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),c=yt(a),y=Fa(a);return(0,L.jsx)(T.Detail,{isLoading:o,markdown:u,navigationTitle:`#${a.number}`,metadata:(0,L.jsxs)(T.Detail.Metadata,{children:[(0,L.jsx)(T.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,L.jsxs)(T.Detail.Metadata.TagList,{title:"Status",children:[(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...i}),a.autoMergeRequest&&(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:T.Color.Yellow})]}),p?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Checks",text:p.text,icon:T.Icon[p.icon]}):null,(0,L.jsx)(T.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Created",text:(0,gr.format)(new Date(a.createdAt),"dd MMM")}):null,(0,L.jsx)(T.Detail.Metadata.Label,{title:"Author",...c}),y.length>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:te(y.length,"Reviewer"),children:y.map(g=>g?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...g},g.id):null)}):null,a.assignees&&a.assignees.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:te(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(g=>{if(!g)return null;let M=V(g);return(0,L.jsx)(T.Detail.Metadata.TagList.Item,{...M},g.id)})}):null,a.labels&&a.labels.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:te(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(g=>g?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:g.name,color:g.color},g.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,L.jsx)(T.Detail.Metadata.TagList,{title:te(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(g=>g?(0,L.jsx)(T.Detail.Metadata.TagList.Item,{text:g.title},g.id):null)}):null,a.milestone?(0,L.jsx)(T.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,L.jsx)(et,{pullRequest:a,viewer:n,mutateList:r,mutateDetail:d})})}var tt=require("react/jsx-runtime");function Wt({pullRequest:e,viewer:r,mutateList:t,sortQuery:n,setSortQuery:a,showAuthor:o=!1}){let d=new Date(e.updatedAt),u=(0,Mr.useMemo)(()=>ka(e),[e]),i=o?yt(e):null,p=Ye(e),c=Ga(e.reviewDecision),y=[{text:(0,Qt.format)(d,"MMM dd"),tooltip:`Updated: ${(0,Qt.format)(d,"EEEE d MMMM yyyy 'at' HH:mm")}`}];if(y.unshift({text:{value:`${u}`,color:u>0?ee.Color.PrimaryText:ee.Color.SecondaryText},icon:ee.Icon.Bubble}),y.unshift(c??{icon:{source:ee.Icon.Circle,tintColor:ee.Color.SecondaryText},tooltip:"No review requested"}),e.repository.autoMergeAllowed&&e.autoMergeRequest&&y.unshift({tag:{value:"Auto-merge",color:ee.Color.Yellow}}),e.commits.nodes){let M=e.commits.nodes[0]?.commit.statusCheckRollup?.state,m=M?dt(M):null;m&&y.unshift(m)}i&&y.splice(y.length-1,0,{icon:i.icon,tooltip:`Author: ${i.text}`});let g=[`${e.number}`];return e.author?.login&&g.push(e.author.login),(0,tt.jsx)(ee.List.Item,{title:e.title,subtitle:{value:`#${e.number}`,tooltip:`Repository: ${e.repository.nameWithOwner}`},icon:{value:p.icon,tooltip:`Status: ${p.text}`},keywords:g,accessories:y,actions:(0,tt.jsx)(et,{pullRequest:e,viewer:r,mutateList:t,sortQuery:n,setSortQuery:a,children:(0,tt.jsx)(ee.Action.Push,{title:"Show Details",icon:ee.Icon.Sidebar,target:(0,tt.jsx)($t,{initialPullRequest:e,viewer:r,mutateList:t})})})},e.id)}var ne=require("react/jsx-runtime"),ho=20;function vo(e){return(0,ne.jsxs)(Y.List.Dropdown,{tooltip:"Status",value:e.value,onChange:r=>e.onChange(r),children:[(0,ne.jsx)(Y.List.Dropdown.Item,{value:"open",title:"Open",icon:{source:"pull-request-open.svg",tintColor:Y.Color.Green}}),(0,ne.jsx)(Y.List.Dropdown.Item,{value:"merged",title:"Merged",icon:{source:"pull-request-merged.svg",tintColor:Y.Color.Purple}}),(0,ne.jsx)(Y.List.Dropdown.Item,{value:"draft",title:"Draft",icon:{source:"pull-request-draft.svg",tintColor:Y.Color.SecondaryText}}),(0,ne.jsx)(Y.List.Dropdown.Item,{value:"closed",title:"Closed",icon:{source:"pull-request-closed.svg",tintColor:Y.Color.Red}}),(0,ne.jsx)(Y.List.Dropdown.Item,{value:"all",title:"All",icon:{source:"pull-request-open.svg",tintColor:Y.Color.PrimaryText}})]})}function Rr(e){let{github:r}=P(),[t,n]=(0,mr.useState)(""),[a,o]=(0,at.useCachedState)("status-filter","open",{cacheNamespace:"github-repo-pr"}),[d,u]=(0,at.useCachedState)("sort-query",$a,{cacheNamespace:"github-repo-pr"}),i=a==="all"?"":`is:${a}`,{data:p,isLoading:c,mutate:y,pagination:g}=(0,at.useCachedPromise)((m,x,f,R)=>async v=>{let A=m&&m.length>0?`repo:${m}`:"",w=await r.searchPullRequests({query:`is:pr ${R} ${A} ${f} archived:false ${x}`.replace(/\s+/g," ").trim(),numberOfItems:ho,after:v.page>0?v.cursor:void 0});return{data:w.search.edges?.map(_=>_?.node).filter(_=>_!=null)??[],hasMore:w.search.pageInfo.hasNextPage,cursor:w.search.pageInfo.endCursor??void 0}},[e.repo,t,d,i]),M=ce(p??[]);return(0,ne.jsx)(Y.List,{isLoading:c,onSearchTextChange:n,navigationTitle:e.repo,throttle:!0,pagination:g,searchBarAccessory:(0,ne.jsx)(vo,{value:a,onChange:o}),children:(0,ne.jsx)(Y.List.Section,{title:"Pull Requests",subtitle:`${M.length}`,children:M.map(m=>(0,ne.jsx)(Wt,{showAuthor:!0,pullRequest:m,mutateList:y,sortQuery:d,setSortQuery:u},m.id))})})}var Oe=require("@raycast/api");var Ar=require("@raycast/utils");var _o=/\.(md|markdown|mdown|mkdn?)$/i;function Pr(e){let{octokit:r}=P(),[t,n]=e.nameWithOwner.split("/");return(0,Ar.useCachedPromise)(async(a,o)=>{try{let{data:d}=await r.repos.getReadme({owner:a,repo:o});if(d.encoding!=="base64"||!d.content)return{markdown:"> This README is too large to preview here. Open the repository in your browser to read it.",found:!0};let u=Buffer.from(d.content,"base64").toString("utf-8");return{markdown:_o.test(d.name)?Ta(u,d.download_url??"",d.path):`\`\`\`
${u}
\`\`\``,found:!0}}catch(d){if(d.status===404)return{markdown:"",found:!1};throw d}},[t,n])}var Fe=require("react/jsx-runtime");function Kt({repository:e}){let{data:r,isLoading:t}=Pr(e),n=r&&!r.found?`# ${e.nameWithOwner}

> This repository doesn't have a README.`:r?.markdown??"";return(0,Fe.jsx)(Oe.Detail,{isLoading:t,navigationTitle:`${e.nameWithOwner} \xB7 README`,markdown:n,actions:(0,Fe.jsxs)(Oe.ActionPanel,{title:e.nameWithOwner,children:[(0,Fe.jsx)(Oe.Action.OpenInBrowser,{url:e.url}),(0,Fe.jsx)(Oe.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL"})]})})}var Z=require("@raycast/api"),Er=require("@raycast/utils");var ue=require("react/jsx-runtime"),To=25;function Yt(e){let{github:r}=P(),[t,n]=e.repository.nameWithOwner.split("/"),{data:a,isLoading:o,pagination:d}=(0,Er.useCachedPromise)((i,p)=>async c=>{let g=(await r.repositoryReleases({owner:i,name:p,numberOfItems:To,after:c.page>0?c.cursor:void 0})).repository?.releases;return{data:g?.nodes?.filter(M=>M!=null)??[],hasMore:g?.pageInfo?.hasNextPage??!1,cursor:g?.pageInfo?.endCursor??void 0}},[t,n]),u=ce(a??[]);return(0,ue.jsx)(Z.List,{isLoading:o,navigationTitle:e.repository.nameWithOwner,pagination:d,children:u.map(i=>(0,ue.jsx)(Z.List.Item,{title:i.name||i.tagName,subtitle:i.tagName,actions:(0,ue.jsxs)(Z.ActionPanel,{title:i.tagName,children:[i.description&&(0,ue.jsx)(Z.Action.Push,{icon:Z.Icon.Eye,title:"View Release Detail",target:(0,ue.jsx)(wo,{release:i})}),(0,ue.jsx)(Z.Action.OpenInBrowser,{url:i.url})]}),accessories:i.publishedAt?[{date:new Date(i.publishedAt),tooltip:`Published at: ${new Date(i.publishedAt).toLocaleString()}`}]:void 0},i.id))})}function wo(e){return(0,ue.jsx)(Z.Detail,{markdown:e.release.description,actions:(0,ue.jsx)(Z.ActionPanel,{title:e.release.tagName,children:(0,ue.jsx)(Z.Action.OpenInBrowser,{url:e.release.url})})})}var E=require("react/jsx-runtime");function Xt({repository:e,mutateList:r,onVisit:t,onUpdate:n,onRemove:a,setSortQuery:o,sortQuery:d,sortTypesData:u}){let{github:i}=P(),{baseClonePath:p,repositoryCloneProtocol:c,application:y}=(0,S.getPreferenceValues)(),{vscodeBuild:g}=(0,S.getPreferenceValues)(),M=g||"vscode";function m(R){let v={...e,viewerHasStarred:R,stargazerCount:Math.max(0,e.stargazerCount+(R?1:-1))};return n?.(v),v}async function x(){await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Starring repository",message:e.name});try{await i.addStar({repositoryId:e.id});let R=m(!0);await r(void 0,{optimisticUpdate(v){return Array.isArray(v)?v.map(A=>A.id===R.id?{...A,...R}:A):v}}),await(0,S.showToast)({style:S.Toast.Style.Success,title:"Starred repository",message:e.name})}catch(R){await(0,S.showToast)({style:S.Toast.Style.Failure,title:"Failed starring repository",message:D(R)})}}async function f(){await(0,S.showToast)({style:S.Toast.Style.Animated,title:"Removing star from repository",message:e.name});try{await i.removeStar({repositoryId:e.id});let R=m(!1);await r(void 0,{optimisticUpdate(v){return Array.isArray(v)?v.map(A=>A.id===R.id?{...A,...R}:A):v}}),await(0,S.showToast)({style:S.Toast.Style.Success,title:"Removed star from repository",message:e.name})}catch(R){await(0,S.showToast)({style:S.Toast.Style.Failure,title:"Failed removing star from repository",message:D(R)})}}return(0,E.jsxs)(S.ActionPanel,{title:e.nameWithOwner,children:[(0,E.jsxs)(S.ActionPanel.Section,{children:[(0,E.jsx)(S.Action.OpenInBrowser,{url:e.url,onOpen:()=>t(e)}),(0,E.jsx)(S.ActionPanel.Submenu,{icon:S.Icon.Globe,title:"Open in Web IDE",shortcut:S.Keyboard.Shortcut.Common.Open,children:fa.map(R=>(0,E.jsx)(S.Action.OpenInBrowser,{title:R.title,icon:R.icon||(0,Cr.getFavicon)(R.baseUrl),url:R.baseUrl+e.nameWithOwner,shortcut:R.shortcut,onOpen:()=>t(e)},R.title))}),p&&y&&(0,E.jsx)(S.Action,{icon:S.Icon.Terminal,title:"Clone and Open (Default Path)",onAction:()=>{t(e),Da(e)},shortcut:{macOS:{modifiers:["cmd","opt"],key:"o"},Windows:{modifiers:["ctrl","alt"],key:"o"}}}),(0,E.jsx)(S.Action.Push,{icon:S.Icon.Terminal,title:"Clone with Options (Choose Path)",target:(0,E.jsx)(wt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","opt","shift"],key:"c"},Windows:{modifiers:["ctrl","alt","shift"],key:"c"}},onPush:()=>t(e)}),(0,E.jsx)(S.Action.Push,{icon:S.Icon.Download,title:"Download as ZIP",target:(0,E.jsx)(Bt,{repository:e}),shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onPush:()=>t(e)}),(0,E.jsx)(S.Action.OpenInBrowser,{icon:{source:"vscode.svg",tintColor:S.Color.PrimaryText},title:"Clone in VS Code",url:`${M}://vscode.git/clone?url=${e.url}`,shortcut:S.Keyboard.Shortcut.Common.Copy,onOpen:()=>t(e)}),e.viewerHasStarred?(0,E.jsx)(S.Action,{title:"Unstar",icon:S.Icon.Star,onAction:f,shortcut:S.Keyboard.Shortcut.Common.Pin}):(0,E.jsx)(S.Action,{title:"Star",icon:{source:"star-filled.svg",tintColor:S.Color.PrimaryText},onAction:x,shortcut:S.Keyboard.Shortcut.Common.Pin})]}),(0,E.jsxs)(S.ActionPanel.Section,{title:"Open in Raycast",children:[(0,E.jsx)(S.Action.Push,{title:"Show Readme",icon:S.Icon.Book,shortcut:{macOS:{modifiers:["cmd","opt"],key:"r"},Windows:{modifiers:["ctrl","alt"],key:"r"}},target:(0,E.jsx)(Kt,{repository:e}),onPush:()=>t(e)}),(0,E.jsx)(S.Action.Push,{title:"Show Issues",icon:{source:"issue-open.svg",tintColor:S.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},target:(0,E.jsx)(pr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,E.jsx)(S.Action.Push,{title:"Show Pull Requests",icon:{source:"pull-request-open.svg",tintColor:S.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"m"},Windows:{modifiers:["ctrl"],key:"m"}},target:(0,E.jsx)(Rr,{repo:e.nameWithOwner}),onPush:()=>t(e)}),(0,E.jsx)(S.Action.Push,{icon:S.Icon.List,title:"Show Releases",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,E.jsx)(Yt,{repository:e}),onPush:()=>t(e)}),(0,E.jsx)(S.Action.Push,{icon:S.Icon.SpeechBubble,title:"Show Discussions",shortcut:{macOS:{modifiers:["cmd","ctrl","opt"],key:"d"},Windows:{modifiers:["ctrl","alt"],key:"d"}},target:(0,E.jsx)(Ja,{repository:e.nameWithOwner}),onPush:()=>t(e)})]}),(0,E.jsxs)(S.ActionPanel.Section,{title:"Open in Browser",children:[(0,E.jsx)(S.Action.OpenInBrowser,{icon:{source:"pull-request-open.svg",tintColor:S.Color.PrimaryText},title:"Open Pull Requests",url:`${e.url}/pulls`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>t(e)}),(0,E.jsx)(S.Action.OpenInBrowser,{icon:{source:"issue-open.svg",tintColor:S.Color.PrimaryText},title:"Open Issues",url:`${e.url}/issues`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onOpen:()=>t(e)}),(0,E.jsx)(S.Action.OpenInBrowser,{icon:{source:"book.svg",tintColor:S.Color.PrimaryText},title:"Open Wiki",url:`${e.url}/wiki`,shortcut:{macOS:{modifiers:["cmd","shift"],key:"w"},Windows:{modifiers:["ctrl","shift"],key:"w"}},onOpen:()=>t(e)}),(0,E.jsx)(S.Action.OpenInBrowser,{icon:{source:"project.svg",tintColor:S.Color.PrimaryText},title:"Open Projects",url:`${e.url}/projects`,shortcut:{macOS:{modifiers:["cmd","shift","opt"],key:"p"},Windows:{modifiers:["ctrl","shift","alt"],key:"p"}},onOpen:()=>t(e)}),(0,E.jsx)(S.Action.OpenInBrowser,{icon:S.Icon.SpeechBubble,title:"Open Discussions",url:`${e.url}/discussions`,onOpen:()=>t(e)})]}),(0,E.jsxs)(S.ActionPanel.Section,{children:[(0,E.jsx)(S.Action.CopyToClipboard,{content:e.url,title:"Copy Repository URL",shortcut:S.Keyboard.Shortcut.Common.CopyPath}),(0,E.jsx)(S.Action.CopyToClipboard,{content:_a(e.nameWithOwner,c),title:"Copy Clone Command",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,E.jsx)(S.Action.CopyToClipboard,{content:e.nameWithOwner,title:"Copy Name with Owner",shortcut:S.Keyboard.Shortcut.Common.CopyName}),(0,E.jsx)(S.Action.CopyToClipboard,{content:e.name,title:"Copy Repository Name"}),(0,E.jsx)(S.Action.CopyToClipboard,{content:e.owner.login,title:"Copy Repository Owner"})]}),(0,E.jsx)(S.ActionPanel.Section,{children:(0,E.jsx)(xe,{data:u,sortQuery:d,setSortQuery:o})}),a?(0,E.jsx)(S.ActionPanel.Section,{children:(0,E.jsx)(S.Action,{title:"Remove from Recently Visited",icon:S.Icon.Trash,style:S.Action.Style.Destructive,shortcut:S.Keyboard.Shortcut.Common.Remove,onAction:()=>a(e)})}):null]})}var Zt=require("react/jsx-runtime");function Et({repository:e,mutateList:r,onVisit:t,onUpdate:n,onRemove:a,sortQuery:o,setSortQuery:d,sortTypesData:u}){let i=V(e.owner),p=e.stargazerCount,c=e.pushedAt?new Date(e.pushedAt):e.updatedAt?new Date(e.updatedAt):void 0,y=[],g=e.primaryLanguage,M=c?(0,Ue.isToday)(c)?`${(0,Ue.differenceInHours)(Date.now(),c)}h`:(0,Ue.format)(c,"MMM d"):void 0;if(g||M){let x=[g?.name,M].filter(Boolean),f=[g?`Language: ${g.name}`:void 0,c?`Updated ${(0,Ue.formatDistanceToNow)(c,{addSuffix:!0})}`:void 0].filter(Boolean);y.push({text:x.join(" \u2022 "),tooltip:f.join(" \u2022 ")})}e.isArchived&&y.unshift({tag:{value:"",color:Be.Color.Orange},icon:Be.Icon.Tray,tooltip:"This repository is archived"}),e.isFork&&y.unshift({icon:{source:"fork.svg",tintColor:Be.Color.Purple},tooltip:"This repository is a fork"});let m=e.viewerHasStarred?"\u2605":"\u2606";return(0,Zt.jsx)(Be.List.Item,{icon:i.icon,title:e.nameWithOwner,...p>0?{subtitle:{value:`${m} ${p}`,tooltip:e.viewerHasStarred?"Starred \xB7 Number of Stars":"Number of Stars"}}:{},accessories:y,actions:(0,Zt.jsx)(Xt,{repository:e,onVisit:t,onUpdate:n,onRemove:a,mutateList:r,sortQuery:o,setSortQuery:d,sortTypesData:u})})}var H=require("@raycast/api");var Ie=require("react/jsx-runtime");function Jt(e){let r=Pe(),t=r?.organizations?.nodes?.filter(o=>o!=null)??[],n=t.map(o=>o.login),a=t.length>1;return(0,Ie.jsxs)(H.List.Dropdown,{tooltip:"Filter Repositories",onChange:e.onFilterChange,storeValue:!0,children:[(0,Ie.jsxs)(H.List.Dropdown.Section,{children:[(0,Ie.jsx)(H.List.Dropdown.Item,{title:"All Repositories",icon:H.Icon.List,value:""}),r&&t.length>0?(0,Ie.jsx)(H.List.Dropdown.Item,{title:"My Repositories",icon:H.Icon.Person,value:ht({userLogin:r.login,orgLogins:n})}):null,a?(0,Ie.jsx)(H.List.Dropdown.Item,{title:"My Organizations",icon:H.Icon.Building,value:ht({orgLogins:n})}):null]}),(0,Ie.jsxs)(H.List.Dropdown.Section,{children:[r?(0,Ie.jsx)(H.List.Dropdown.Item,{icon:{source:r.avatarUrl??H.Icon.PersonCircle,mask:H.Image.Mask.Circle},title:r.login,value:`user:${r.login}`}):null,t.map(o=>(0,Ie.jsx)(H.List.Dropdown.Item,{icon:{source:o.avatarUrl??H.Icon.PersonCircle,mask:H.Image.Mask.Circle},title:o.login,value:`org:${o.login}`},o.login))]})]})}var fr=require("@raycast/utils");var Dr=(0,fr.withAccessToken)(Sa);var fe=require("react/jsx-runtime");function Oo(){let{github:e}=P(),r=(0,ke.getPreferenceValues)(),[t,n]=(0,oe.useState)(""),[a,o]=(0,oe.useState)(null),[d,u]=(0,Ct.useCachedState)("sort-query",Ua,{cacheNamespace:"github-search-repo"}),i=Tt,{data:p,visitRepository:c,updateRepository:y,removeRepository:g}=xa(t,a),M=(0,oe.useMemo)(()=>`${a} ${t} ${d} fork:${r.includeForks} ${r.includeArchived?"":"archived:false"}`.toLowerCase(),[t,a,d,r.includeForks,r.includeArchived]),{data:m,isLoading:x,error:f,mutate:R,pagination:v}=(0,Ct.useCachedPromise)(F=>async ve=>{if(!F)return{data:[],hasMore:!1};let Le=await e.searchRepositories({query:F,numberOfItems:ba(),after:ve.page>0?ve.cursor:void 0});return{data:Qa(Le.search.nodes),hasMore:Le.search.pageInfo.hasNextPage,cursor:Le.search.pageInfo.endCursor??void 0}},[t.trim()||a?.trim()?M:null],{keepPreviousData:!1}),A=(0,oe.useMemo)(()=>ce(m??[]),[m]),w=(0,oe.useMemo)(()=>new Set(A.map(F=>F.id)),[A]);(0,oe.useEffect)(()=>p.forEach(F=>A.find(ve=>ve.id===F.id&&c(ve))),[A]);let _=(0,oe.useMemo)(()=>p.filter(F=>w.has(F.id)),[p,w]),ge=(0,oe.useMemo)(()=>new Set(_.map(F=>F.id)),[_]),Me=(0,oe.useMemo)(()=>A.filter(F=>!ge.has(F.id)),[ge,A]),he=t.trim()&&A.length>0?_:p;return(0,fe.jsxs)(ke.List,{isLoading:x,searchBarPlaceholder:"Search in public and private repositories",onSearchTextChange:n,searchBarAccessory:(0,fe.jsx)(Jt,{onFilterChange:o}),throttle:!r.disableThrottle,pagination:v,children:[he.length>0?(0,fe.jsx)(ke.List.Section,{title:t.trim()?"Visited Repositories":"Recent Visited Repositories",subtitle:String(he.length),children:he.map(F=>(0,fe.jsx)(Et,{repository:F,onVisit:c,onUpdate:y,onRemove:g,mutateList:R,sortQuery:d,setSortQuery:u,sortTypesData:i},F.id))}):null,m?(0,fe.jsx)(ke.List.Section,{title:t?"Search Results":"Found Repositories",subtitle:`${Me.length}`,children:Me.map(F=>(0,fe.jsx)(Et,{repository:F,onVisit:c,onUpdate:y,mutateList:R,sortQuery:d,setSortQuery:u,sortTypesData:i},F.id))}):null,(0,fe.jsx)(Ut,{searchText:t,isLoading:x,error:f})]})}var Bo=Dr(Oo);
