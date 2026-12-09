"use strict";var ot=Object.create;var ae=Object.defineProperty;var it=Object.getOwnPropertyDescriptor;var st=Object.getOwnPropertyNames;var ut=Object.getPrototypeOf,pt=Object.prototype.hasOwnProperty;var lt=(t,i)=>{for(var e in i)ae(t,e,{get:i[e],enumerable:!0})},Ae=(t,i,e,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let a of st(i))!pt.call(t,a)&&a!==e&&ae(t,a,{get:()=>i[a],enumerable:!(r=it(i,a))||r.enumerable});return t};var ct=(t,i,e)=>(e=t!=null?ot(ut(t)):{},Ae(i||!t||!t.__esModule?ae(e,"default",{value:t,enumerable:!0}):e,t)),yt=t=>Ae(ae({},"__esModule",{value:!0}),t);var Oa={};lt(Oa,{default:()=>Ba});module.exports=yt(Oa);var ee=require("@raycast/api"),Je=require("@raycast/utils"),et=require("react");var G=require("@raycast/api");var l=require("@raycast/api"),N=require("@raycast/utils"),We=require("react");var _e=require("@octokit/rest"),ve=require("@raycast/api"),Te=require("@raycast/utils"),he=require("graphql-request");var u=ct(require("graphql-tag")),Q=u.default`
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
`,St=u.default`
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
  ${Q}
`,_=u.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,$=u.default`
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
  ${_}
`,re=u.default`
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
  ${$}
  ${Q}
  ${_}
`,dt=u.default`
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
  ${$}
  ${Q}
  ${_}
`,Pe=u.default`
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
`,Ee=u.default`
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
`,Ce=u.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,It=u.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,De=u.default`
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
  ${$}
  ${It}
`,fe=u.default`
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
  ${Q}
  ${$}
  ${_}
`,bt=u.default`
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
  ${Q}
  ${$}
  ${_}
`,gt=u.default`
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
`,xe=u.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,Se=u.default`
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
`,Mt=u.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,mt=u.default`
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
`,Rt=u.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,At=u.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Pt=u.default`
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
  ${St}
`,Et=u.default`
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
`,Ct=u.default`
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
  ${_}
`,Dt=u.default`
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
`,ft=u.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${dt}
`,xt=u.default`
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
  ${re}
`,Ut=u.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${re}
`,_t=u.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,vt=u.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Tt=u.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ht=u.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,wt=u.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Bt=u.default`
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
  ${re}
`,Ot=u.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${Pe}
`,Lt=u.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${Ee}
`,Vt=u.default`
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
  ${Pe}
  ${Ee}
`,qt=u.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Ce}
`,Nt=u.default`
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
  ${Ce}
`,Ft=u.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,jt=u.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${De}
`,kt=u.default`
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
  ${fe}
`,zt=u.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${bt}
`,Gt=u.default`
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
  ${_}
`,Ht=u.default`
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
`,Qt=u.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${gt}
`,$t=u.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Wt=u.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Kt=u.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Yt=u.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Zt=u.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Xt=u.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Jt=u.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,ea=u.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,ta=u.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,aa=u.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ra=u.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,na=u.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,oa=u.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ia=u.default`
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
`,sa=u.default`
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
  ${fe}
`,ua=u.default`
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
  ${Se}
`,pa=u.default`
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
  ${Se}
`,la=u.default`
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
`,ca=u.default`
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
`,ya=u.default`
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
  ${xe}
  ${_}
`,Sa=u.default`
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
  ${xe}
`,da=u.default`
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
  ${re}
`,Ia=u.default`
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
  ${Mt}
`,ba=u.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,ga=u.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ma=u.default`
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
  ${Se}
`,ma=u.default`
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
  ${_}
  ${De}
`,Ra=u.default`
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
  ${_}
`,Aa=u.default`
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
`,Pa=(t,i,e,r)=>t();function Ue(t,i=Pa){return{createLinkedBranch(e,r,a){return i(n=>t.request({document:mt,variables:e,requestHeaders:{...r,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,r,a){return i(n=>t.request({document:Rt,variables:e,requestHeaders:{...r,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,r,a){return i(n=>t.request({document:At,variables:e,requestHeaders:{...r,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,a){return i(n=>t.request({document:Pt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,a){return i(n=>t.request({document:Et,variables:e,requestHeaders:{...r,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,a){return i(n=>t.request({document:Ct,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,a){return i(n=>t.request({document:Dt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,a){return i(n=>t.request({document:ft,variables:e,requestHeaders:{...r,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,r,a){return i(n=>t.request({document:xt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,r,a){return i(n=>t.request({document:Ut,variables:e,requestHeaders:{...r,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,r,a){return i(n=>t.request({document:_t,variables:e,requestHeaders:{...r,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,r,a){return i(n=>t.request({document:vt,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,a){return i(n=>t.request({document:Tt,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,a){return i(n=>t.request({document:ht,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,a){return i(n=>t.request({document:wt,variables:e,requestHeaders:{...r,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,r,a){return i(n=>t.request({document:Bt,variables:e,requestHeaders:{...r,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,r,a){return i(n=>t.request({document:Ot,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,a){return i(n=>t.request({document:Lt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,a){return i(n=>t.request({document:Vt,variables:e,requestHeaders:{...r,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,a){return i(n=>t.request({document:qt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,a){return i(n=>t.request({document:Nt,variables:e,requestHeaders:{...r,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,a){return i(n=>t.request({document:Ft,variables:e,requestHeaders:{...r,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,r,a){return i(n=>t.request({document:jt,variables:e,requestHeaders:{...r,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,r,a){return i(n=>t.request({document:kt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,r,a){return i(n=>t.request({document:zt,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,a){return i(n=>t.request({document:Gt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,a){return i(n=>t.request({document:Ht,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,a){return i(n=>t.request({document:Qt,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,r,a){return i(n=>t.request({document:$t,variables:e,requestHeaders:{...r,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,a){return i(n=>t.request({document:Wt,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,a){return i(n=>t.request({document:Kt,variables:e,requestHeaders:{...r,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,a){return i(n=>t.request({document:Yt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,a){return i(n=>t.request({document:Zt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,a){return i(n=>t.request({document:Xt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,a){return i(n=>t.request({document:Jt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,r,a){return i(n=>t.request({document:ea,variables:e,requestHeaders:{...r,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,r,a){return i(n=>t.request({document:ta,variables:e,requestHeaders:{...r,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,a){return i(n=>t.request({document:aa,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,a){return i(n=>t.request({document:ra,variables:e,requestHeaders:{...r,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,a){return i(n=>t.request({document:na,variables:e,requestHeaders:{...r,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,a){return i(n=>t.request({document:oa,variables:e,requestHeaders:{...r,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,a){return i(n=>t.request({document:ia,variables:e,requestHeaders:{...r,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,r,a){return i(n=>t.request({document:sa,variables:e,requestHeaders:{...r,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,r,a){return i(n=>t.request({document:ua,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,r,a){return i(n=>t.request({document:pa,variables:e,requestHeaders:{...r,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,a){return i(n=>t.request({document:la,variables:e,requestHeaders:{...r,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,a){return i(n=>t.request({document:ca,variables:e,requestHeaders:{...r,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,r,a){return i(n=>t.request({document:ya,variables:e,requestHeaders:{...r,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,a){return i(n=>t.request({document:Sa,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,a){return i(n=>t.request({document:da,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,r,a){return i(n=>t.request({document:Ia,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,r,a){return i(n=>t.request({document:ba,variables:e,requestHeaders:{...r,...n},signal:a}),"addStar","mutation",e)},removeStar(e,r,a){return i(n=>t.request({document:ga,variables:e,requestHeaders:{...r,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,r,a){return i(n=>t.request({document:Ma,variables:e,requestHeaders:{...r,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,r,a){return i(n=>t.request({document:ma,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,r,a){return i(n=>t.request({document:Ra,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,a){return i(n=>t.request({document:Aa,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStatsDetails","query",e)}}}var de=null,Ie=null,we=null,Ea=(0,ve.getPreferenceValues)();function Ca({token:t,type:i}){let e=i==="personal"?`token ${t}`:`bearer ${t}`;we=t,de=Ue(new he.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),Ie=new _e.Octokit({auth:t})}var Be=Te.OAuthService.github({personalAccessToken:Ea.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Ca});function P(){if(!de||!Ie)throw new Error("GitHub clients not initialized");return{github:de,octokit:Ie,token:we}}var R=require("@raycast/api"),je=require("@raycast/utils"),ke=require("date-fns");var Oe=require("@raycast/api"),Da=require("lodash");var W=require("@raycast/api");function v(t){return t?{icon:{source:t.avatarUrl??W.Icon.Person,mask:W.Image.Mask.Circle},text:(t.name?t.name:t.login)??"-"}:{icon:W.Icon.Person,text:"Unknown"}}function z(t,i,{suffix:e="s",withNumber:r=!1}={}){let a=`${i}${t!==1?e:""}`;return r?`${t} ${a}`:a}var B=require("@raycast/api");function ne(t){return t.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:B.Color.SecondaryText},text:"Closed as not planned",color:B.Color.Purple}:t.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:B.Color.Purple},text:"Closed as completed",color:B.Color.Purple}:t.closed?{icon:{source:"issue-closed.svg",tintColor:B.Color.Purple},text:"Closed",color:B.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:B.Color.Green},text:"Open",color:B.Color.Green}}function oe(t){return v(t.author)}var Le=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ve="sort:updated-desc";var qe=require("@raycast/utils");function q(){let{github:t}=P(),{data:i}=(0,qe.useCachedPromise)(async()=>(await t.getViewer()).viewer);return i}var o=require("@raycast/api"),ie=require("@raycast/utils"),se=require("react");function E(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var C=require("@raycast/api"),T=require("react/jsx-runtime"),Fe=({sortQuery:t,setSortQuery:i,data:e})=>i?(0,T.jsxs)(C.ActionPanel.Submenu,{title:"Sort by",icon:C.Icon.ArrowUp,shortcut:C.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,T.jsx)(Ne,{title:r,value:a,sortQuery:t??"",setSortQuery:i},a||"relevance")),e.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,T.jsx)(C.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,T.jsx)(Ne,{title:r,value:a,sortQuery:t??"",setSortQuery:i},a))})]}):(0,T.jsx)(T.Fragment,{}),Ne=({title:t,value:i,sortQuery:e,setSortQuery:r})=>(0,T.jsx)(C.Action,{title:t,icon:e===i?{source:C.Icon.CheckCircle,tintColor:C.Color.Green}:C.Icon.Circle,onAction:()=>r(i)});var y=require("react/jsx-runtime");function K({issue:t,mutateList:i,mutateDetail:e,children:r,setSortQuery:a,sortQuery:n}){let{github:I}=P(),d=q();async function p(){i&&await i(),e&&await e()}async function c(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Reopening issue #${t.number}`}),await I.reopenIssue({nodeId:t.id}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} is now open`})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed reopening issue",message:E(s)})}}async function m(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${t.number} as completed`}),await I.closeIssue({nodeId:t.id,stateReason:"COMPLETED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} closed as completed`})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as completed",message:E(s)})}}async function S(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Closing issue #${t.number} as not planned`}),await I.closeIssue({nodeId:t.id,stateReason:"NOT_PLANNED"}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:`Issue #${t.number} closed as not planned`})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed closing issue as not planned",message:E(s)})}}async function x(s){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Assigning to me"});let b=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await I.changeIssueAssignees({issueId:t.id,assigneeIds:[...b,s]}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Assigned to me"})}catch(b){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed assigning to me",message:E(b)})}}async function V(s){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Un-assigning from me"});let b=t.assignees.nodes?.filter(g=>!!g).map(g=>g?.id)??[];await I.changeIssueAssignees({issueId:t.id,assigneeIds:b?.filter(g=>g!==s)}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Un-assigned from me"})}catch(b){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed un-assigning from me",message:E(b)})}}async function D(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:`Creating branch for issue #${t.number}`});let s=t.repository.defaultBranchRef?.target?.oid;if(!s)throw new Error("Repository default branch commit SHA is unavailable");let g=(await I.createLinkedBranch({input:{issueId:t.id,oid:s}})).createLinkedBranch?.linkedBranch?.ref?.name;await p(),g&&await(0,o.showToast)({style:o.Toast.Style.Success,title:`${g} is created`,primaryAction:{title:"Copy Branch Name",shortcut:o.Keyboard.Shortcut.Common.Copy,onAction:()=>o.Clipboard.copy(g)}})}catch(s){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed creating a branch",message:E(s)})}}async function h(s,b){if(await(0,o.confirmAlert)({icon:o.Icon.Trash,title:"Delete the branch",message:`${b} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:o.Alert.ActionStyle.Destructive}}))try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Deleting a branch"}),await I.deleteLinkedBranch({input:{linkedBranchId:s}}),await p(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Deleted the branch"})}catch(g){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed deleting the branch",message:E(g)})}}let j=v(d),k=t.assignees.nodes?.some(s=>s?.isViewer),w=t.linkedBranches?.nodes?.length?t.linkedBranches.nodes[0]:null;return(0,y.jsxs)(o.ActionPanel,{title:`#${t.number} in ${t.repository.nameWithOwner}`,children:[r,(0,y.jsx)(o.Action.OpenInBrowser,{url:t.url}),(0,y.jsxs)(o.ActionPanel.Section,{children:[d?(0,y.jsx)(o.Action,{title:k?"Unassign from Me":"Assign to Me",icon:j.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>k?V(d.id):x(d.id)}):null,(0,y.jsx)(fa,{issue:t,mutate:p}),(0,y.jsx)(xa,{issue:t,mutate:p}),w?null:(0,y.jsx)(o.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>D()}),(0,y.jsx)(Ua,{issue:t,mutate:p})]}),(0,y.jsx)(o.ActionPanel.Section,{children:t.closed?(0,y.jsx)(o.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:o.Color.Green},onAction:c}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(o.Action,{title:"Close Issue as Completed",style:o.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:o.Color.Red},onAction:m}),(0,y.jsx)(o.Action,{title:"Close Issue as Not Planned",style:o.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:o.Color.Red},onAction:S}),w?(0,y.jsx)(o.Action,{title:"Delete Issue Branch",style:o.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:o.Color.Red},onAction:()=>h(w?.id||"",w.ref?.name??"")}):null]})}),(0,y.jsxs)(o.ActionPanel.Section,{children:[(0,y.jsx)(o.Action.CopyToClipboard,{content:t.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:t.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:t.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,y.jsx)(o.Action.CopyToClipboard,{content:`[${t.title}](${t.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),w?.ref?.name?(0,y.jsx)(o.Action.CopyToClipboard,{content:w.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,y.jsxs)(o.ActionPanel.Section,{children:[(0,y.jsx)(Fe,{data:Le,sortQuery:n,setSortQuery:a}),(0,y.jsx)(o.Action,{icon:o.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:o.Keyboard.Shortcut.Common.Refresh})]})]})}function fa({issue:t,mutate:i}){let{github:e}=P(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:I}=(0,ie.useCachedPromise)(async p=>e.repositoryCollaboratorsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function d({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding assignee",message:c});let m=n?.repository?.issue?.assignees.nodes?.filter(S=>!!S).map(S=>S?.id)??[];await e.changeIssueAssignees({issueId:t.id,assigneeIds:[...m,p]}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added assignee",message:c})}catch(m){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding assignee",message:E(m)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Add Assignee",icon:o.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:I?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):n?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let c=v(p);return(0,y.jsx)(o.Action,{title:c.text,icon:c.icon,onAction:()=>d({id:p.id,text:c.text})},p.id)})})}function xa({issue:t,mutate:i}){let{github:e}=P(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:I}=(0,ie.useCachedPromise)(async p=>e.repositoryProjectsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function d({id:p,text:c}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Adding to project",message:c}),await e.addIssueToProject({issueId:t.id,projectId:p}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Added to project",message:c})}catch(m){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed adding to project",message:E(m)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:I?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):n?.repository?.projectsV2.nodes?.map(p=>p?(0,y.jsx)(o.Action,{title:p.title,onAction:()=>d({id:p.id,text:p.title})},p.id):null)})}function Ua({issue:t,mutate:i}){let{github:e}=P(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:I}=(0,ie.useCachedPromise)(async c=>e.milestonesForRepository({owner:c.repository.owner.login,name:c.repository.name}),[t],{execute:r});async function d(){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Removing milestone"}),await e.changeIssueMilestone({issueId:t.id,milestoneId:null}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Removed milestone"})}catch(c){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed removing milestone",message:E(c)})}}async function p({id:c,text:m}){try{await(0,o.showToast)({style:o.Toast.Style.Animated,title:"Setting milestone",message:m}),await e.changeIssueMilestone({issueId:t.id,milestoneId:c}),await i(),await(0,o.showToast)({style:o.Toast.Style.Success,title:"Milestone set",message:m})}catch(S){await(0,o.showToast)({style:o.Toast.Style.Failure,title:"Failed setting milestone",message:E(S)})}}return(0,y.jsx)(o.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:o.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:I?(0,y.jsx)(o.Action,{title:"Loading\u2026"}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(o.Action,{title:"No Milestone",onAction:()=>d()}),n?.repository?.milestones?.nodes?.map(c=>c?(0,y.jsx)(o.Action,{title:c.title,onAction:()=>p({id:c.id,text:c.title}),autoFocus:t.milestone?.id===c.id},c.id):null)]})})}var A=require("react/jsx-runtime");function Y({initialIssue:t,mutateList:i}){let{github:e}=P(),r=q(),{data:a,isLoading:n,mutate:I}=(0,je.useCachedPromise)(async S=>(await e.issueDetails({nodeId:S})).node,[t.id],{initialData:t}),d=`# ${a.title}`;a?.body&&(d+=`

${a.body}`);let p=ne(a),c=oe(a),m=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,A.jsx)(R.Detail,{isLoading:n,markdown:d,navigationTitle:`#${a.number}`,metadata:(0,A.jsxs)(R.Detail.Metadata,{children:[(0,A.jsx)(R.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,A.jsx)(R.Detail.Metadata.TagList,{title:"Status",children:(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...p})}),m?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:R.Color.PrimaryText},text:m}):null,a.updatedAt?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Updated",text:(0,ke.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,A.jsx)(R.Detail.Metadata.Label,{title:"Author",...c}),a.assignees&&a.assignees.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(S=>{if(!S)return null;let x=v(S);return(0,A.jsx)(R.Detail.Metadata.TagList.Item,{...x},S.id)})}):null,a.labels&&a.labels.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(S=>S?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:S.name,color:S.color},S.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,A.jsx)(R.Detail.Metadata.TagList,{title:z(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(S=>S?(0,A.jsx)(R.Detail.Metadata.TagList.Item,{text:S.title},S.id):null)}):null,a.milestone?(0,A.jsx)(R.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,A.jsx)(K,{issue:a,viewer:r,mutateList:i,mutateDetail:I})})}var ze=require("@raycast/utils");var ue=(0,ze.withAccessToken)(Be);var $e=require("@raycast/utils");var be=require("node:child_process");var He=require("node:util"),f=require("@raycast/api"),_a=require("@raycast/utils");var Qr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:f.Color.PrimaryText},shortcut:f.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:f.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:f.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:f.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText}}];var va=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Ta=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],ha=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],$r=va[0].value,Wr=Ta[0].value,Kr=ha[0].value;var Yr=(0,He.promisify)(be.execFile);var Z="\x1B",Ge="\x07",Zr=new RegExp(`${Z}][^${Ge}${Z}]*(?:${Ge}|${Z}\\\\)`,"g"),Xr=new RegExp(`${Z}\\[[0-9;?]*[A-Za-z]`,"g"),Jr=new RegExp(`${Z}\\([0-9A-Za-z]`,"g");function Qe(t,i,e){if(e)return`repo:${e}`;let r=i.filter(Boolean);return t==="all"?"":t==="exclude"?r.map(a=>`-repo:${a}`).join(" "):r.map(a=>`repo:${a}`).join(" ")}function pe(){let{github:t}=P(),r=["user:@me",...q()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,$e.useCachedPromise)(async a=>{let I=(await Promise.allSettled(a.split(" ").map(d=>t.searchRepositories({query:`${d} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(d=>d.status==="fulfilled"?d.value.search.nodes:[]);return[...new Map(I.map(d=>[d.id,d])).values()].sort((d,p)=>new Date(p.updatedAt).getTime()-new Date(d.updatedAt).getTime())},[r])}var M=require("react/jsx-runtime");function ge({draftValues:t}){let{push:i}=(0,l.useNavigation)(),{data:e}=pe(),{github:r}=P(),{openInBrowserAfterCreate:a}=(0,l.getPreferenceValues)(),{handleSubmit:n,itemProps:I,values:d,setValue:p,reset:c,focus:m}=(0,N.useForm)({async onSubmit(s){let b=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"});try{let U=(await r.createIssue({repositoryId:s.repository,title:s.title,body:s.description,assigneeIds:s.assignees,labelIds:s.labels,milestoneId:s.milestone||null,issueTypeId:s.issueType||null}))?.createIssue?.issue;if(U&&(await Promise.all(s.projects.map(te=>r.addIssueToProject({issueId:U.id,projectId:te}))),b.style=l.Toast.Style.Success,b.title="Created issue",b.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,M.jsx)(Y,{initialIssue:U}))},b.secondaryAction={title:"Copy URL",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(U.url)},a))try{await(0,l.open)(U.url)}catch{}c({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),m("repository")}catch(g){b.style=l.Toast.Style.Failure,b.title="Failed creating issue",b.message=E(g)}},initialValues:{repository:t?.repository??"",title:t?.title??"",description:t?.description??"",reviewers:t?.reviewers??[],assignees:t?.assignees??[],labels:t?.labels??[],projects:t?.projects??[],milestone:t?.milestone??"",issueType:t?.issueType??""},validation:{repository:N.FormValidation.Required,title:N.FormValidation.Required}}),{data:S}=(0,N.useCachedPromise)(s=>{let b=e?.find(g=>g.id===s);return b?r.dataForRepository({owner:b.owner.login,name:b.name}):Promise.resolve(null)},[d.repository],{execute:!!d.repository}),x=S?.repository?.collaborators?.nodes,V=S?.repository?.labels?.nodes,D=S?.repository?.projectsV2?.nodes??[],h=S?.repository?.owner?.__typename==="Organization"?S.repository.owner.projectsV2?.nodes??[]:[],j=[...D,...h].filter((s,b,g)=>s?g.findIndex(U=>U?.id===s.id)===b:!1),k=S?.repository?.milestones?.nodes,w=S?.repository?.issueTypes?.nodes?.filter(s=>s&&s.isEnabled);return(0,We.useEffect)(()=>{p("description",""),p("assignees",[]),p("labels",[]),p("projects",[]),p("milestone",""),p("issueType","")},[d.repository]),(0,M.jsxs)(l.Form,{actions:(0,M.jsx)(l.ActionPanel,{children:(0,M.jsx)(l.Action.SubmitForm,{onSubmit:n,title:"Create Issue"})}),enableDrafts:!0,children:[(0,M.jsx)(l.Form.Dropdown,{...I.repository,title:"Repository",storeValue:!0,children:e?.map(s=>(0,M.jsx)(l.Form.Dropdown.Item,{title:s.nameWithOwner,value:s.id,icon:{source:s.owner.avatarUrl,mask:l.Image.Mask.Circle}},s.id))}),(0,M.jsx)(l.Form.Separator,{}),(0,M.jsx)(l.Form.TextField,{...I.title,title:"Title",placeholder:"Issue title"}),(0,M.jsx)(l.Form.TextArea,{...I.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,M.jsx)(l.Form.TagPicker,{...I.assignees,title:"Assignees",children:x?.map(s=>{if(!s)return null;let b=v(s);return(0,M.jsx)(l.Form.TagPicker.Item,{icon:b.icon,title:b.text,value:s.id},s.id)})}),(0,M.jsx)(l.Form.TagPicker,{...I.labels,title:"Labels",children:V?.map(s=>s?(0,M.jsx)(l.Form.TagPicker.Item,{title:s.name,value:s.id,icon:{source:l.Icon.Dot,tintColor:s.color}},s.id):null)}),(0,M.jsx)(l.Form.TagPicker,{...I.projects,title:"Projects",children:j?.map(s=>s?(0,M.jsx)(l.Form.TagPicker.Item,{title:s.title,value:s.id},s.id):null)}),(0,M.jsxs)(l.Form.Dropdown,{...I.issueType,title:"Issue Type",children:[(0,M.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),w?.map(s=>s?(0,M.jsx)(l.Form.Dropdown.Item,{icon:{source:l.Icon.Dot,tintColor:s.color},title:s.name,value:s.id},s.id):null)]}),(0,M.jsxs)(l.Form.Dropdown,{...I.milestone,title:"Milestone",children:[(0,M.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),k?.map(s=>s?(0,M.jsx)(l.Form.Dropdown.Item,{title:s.title,value:s.id},s.id):null)]})]})}var Sn=ue(ge);var X=require("react/jsx-runtime");function Me(){return(0,X.jsx)(G.List.EmptyView,{title:"No issues found",actions:(0,X.jsx)(G.ActionPanel,{children:(0,X.jsx)(G.Action.Push,{title:"Create Issue",target:(0,X.jsx)(ge,{})})})})}var O=require("@raycast/api"),Ke=require("date-fns");var J=require("react/jsx-runtime");function me({issue:t,viewer:i,mutateList:e,sortQuery:r,setSortQuery:a}){let n=new Date(t.updatedAt),I=oe(t),d=ne(t),p=[{date:n,tooltip:`Updated: ${(0,Ke.format)(n,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:I.icon,tooltip:`Author: ${I.text}`}];t.comments.totalCount>0&&p.unshift({text:`${t.comments.totalCount}`,icon:O.Icon.Bubble}),t.linkedBranches?.nodes?.length&&p.unshift({icon:{source:"branch.svg",tintColor:O.Color.SecondaryText},tooltip:t.linkedBranches.nodes[0]?.ref?.name});let c=[`${t.number}`];return t.author?.login&&c.push(t.author.login),(0,J.jsx)(O.List.Item,{title:t.title,subtitle:{value:`#${t.number}`,tooltip:`Repository: ${t.repository.nameWithOwner}`},icon:{value:d.icon,tooltip:`Status: ${d.text}`},keywords:c,accessories:p,actions:(0,J.jsx)(K,{issue:t,mutateList:e,viewer:i,sortQuery:r,setSortQuery:a,children:(0,J.jsx)(O.Action.Push,{title:"Show Details",icon:O.Icon.Sidebar,target:(0,J.jsx)(Y,{initialIssue:t,viewer:i,mutateList:e})})})},t.id)}var L=require("@raycast/api");var H=require("react/jsx-runtime");function Re({setSelectedRepository:t,withAllRepositories:i=!0}){let{data:e}=pe();return(0,H.jsxs)(L.List.Dropdown,{tooltip:"Select Repository",storeValue:!0,onChange:t,children:[i?(0,H.jsx)(L.List.Dropdown.Item,{value:"",title:"All Repositories",icon:L.Icon.List}):null,e&&e.length>0?(0,H.jsx)(L.List.Dropdown.Section,{children:e.map(r=>(0,H.jsx)(L.List.Dropdown.Item,{title:r.nameWithOwner,value:r.nameWithOwner,icon:{source:r.owner.avatarUrl,mask:L.Image.Mask.Circle}},r.id))}):null]})}var Ye=require("@raycast/utils"),le=require("date-fns"),Ze=require("lodash");function Xe({sortQuery:t,repository:i,showCreated:e,showAssigned:r,showMentioned:a,showRecentlyClosed:n,filterMode:I,repositoryList:d}){let{github:p}=P(),{data:c,...m}=(0,Ye.useCachedPromise)(async(s,b,g,U,te,ce,tt,at)=>{let rt=`updated:>${(0,le.format)((0,le.subDays)(Date.now(),60),"yyyy-MM-dd")}`,nt=Qe(tt,at,s);return(await Promise.all([...g?["is:issue author:@me archived:false is:open"]:[],...ce?["is:issue author:@me archived:false is:closed"]:[],...U?["is:issue assignee:@me archived:false is:open"]:[],...U&&ce?["is:issue assignee:@me archived:false is:closed"]:[],...te?["is:issue mentions:@me archived:false is:open"]:[],...te&&ce?["is:issue mentions:@me archived:false is:closed"]:[]].map(ye=>p.searchIssues({query:`${ye} ${b} ${rt} ${nt}`,numberOfItems:20})))).map(ye=>ye.search.nodes)},[i,t,e,r,a,n,I,d]),S,x,V,D,h,j;if(c){let s=0;e&&(S=c[s++]),n&&(x=c[s++]),r&&(V=c[s++],n&&(D=c[s++])),a&&(h=c[s++],n&&(j=c[s++]))}let k=(0,Ze.uniqBy)([...x||[],...D||[],...j||[]],"id");return{data:[{title:"Created",issues:S},{title:"Assigned",issues:V},{title:"Mentioned",issues:h},{title:"Recently Closed",issues:k}].filter(s=>s.issues&&s.issues.length>0).map(s=>{let b=z(s.issues?.length??0,"issue",{withNumber:!0});return{...s,subtitle:b}}),...m}}var F=require("react/jsx-runtime");function wa(){let t=q(),[i,e]=(0,et.useState)(null),[r,a]=(0,Je.useCachedState)("sort-query",Ve,{cacheNamespace:"github-my-issue"}),{showCreated:n,showAssigned:I,showMentioned:d,showRecentlyClosed:p,repositoryFilterMode:c,repositoryList:m}=(0,ee.getPreferenceValues)(),{data:S,isLoading:x,mutate:V}=Xe({repository:i,sortQuery:r,showCreated:n,showAssigned:I,showMentioned:d,showRecentlyClosed:p,filterMode:c,repositoryList:m?.split(",").map(D=>D.trim())||[]});return(0,F.jsxs)(ee.List,{isLoading:x,searchBarPlaceholder:"Filter by title, number, or assignee",searchBarAccessory:(0,F.jsx)(Re,{setSelectedRepository:e}),children:[S.map(D=>(0,F.jsx)(ee.List.Section,{title:D.title,subtitle:D.subtitle,children:D.issues?.map(h=>(0,F.jsx)(me,{issue:h,viewer:t,mutateList:V,sortQuery:r,setSortQuery:a},h.id))},D.title)),(0,F.jsx)(Me,{})]})}var Ba=ue(wa);
