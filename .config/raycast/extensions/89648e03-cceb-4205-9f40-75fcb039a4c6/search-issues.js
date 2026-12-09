"use strict";var nt=Object.create;var ae=Object.defineProperty;var ot=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var st=Object.getPrototypeOf,ut=Object.prototype.hasOwnProperty;var pt=(t,o)=>{for(var e in o)ae(t,e,{get:o[e],enumerable:!0})},Re=(t,o,e,r)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of it(o))!ut.call(t,a)&&a!==e&&ae(t,a,{get:()=>o[a],enumerable:!(r=ot(o,a))||r.enumerable});return t};var Ae=(t,o,e)=>(e=t!=null?nt(st(t)):{},Re(o||!t||!t.__esModule?ae(e,"default",{value:t,enumerable:!0}):e,t)),lt=t=>Re(ae({},"__esModule",{value:!0}),t);var qa={};pt(qa,{default:()=>Va});module.exports=lt(qa);var te=require("@raycast/api"),pe=require("@raycast/utils"),at=require("lodash"),me=require("react");var _e=require("@octokit/rest"),ve=require("@raycast/api"),he=require("@raycast/utils"),Te=require("graphql-request");var s=Ae(require("graphql-tag")),$=s.default`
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
`,ct=s.default`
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
  ${$}
`,U=s.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,W=s.default`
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
  ${U}
`,re=s.default`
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
  ${W}
  ${$}
  ${U}
`,yt=s.default`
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
  ${W}
  ${$}
  ${U}
`,Pe=s.default`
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
`,Ee=s.default`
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
`,Ce=s.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,St=s.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,De=s.default`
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
  ${W}
  ${St}
`,fe=s.default`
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
  ${$}
  ${W}
  ${U}
`,dt=s.default`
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
  ${$}
  ${W}
  ${U}
`,It=s.default`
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
`,xe=s.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,le=s.default`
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
`,bt=s.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,gt=s.default`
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
`,Mt=s.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,mt=s.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Rt=s.default`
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
  ${ct}
`,At=s.default`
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
`,Pt=s.default`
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
  ${U}
`,Et=s.default`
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
`,Ct=s.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${yt}
`,Dt=s.default`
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
`,ft=s.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${re}
`,xt=s.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ut=s.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,_t=s.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,vt=s.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ht=s.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Tt=s.default`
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
`,wt=s.default`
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
`,Bt=s.default`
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
`,Ot=s.default`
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
`,Lt=s.default`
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
`,Vt=s.default`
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
`,qt=s.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Nt=s.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${De}
`,Ft=s.default`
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
`,jt=s.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${dt}
`,kt=s.default`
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
  ${U}
`,zt=s.default`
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
`,Gt=s.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${It}
`,Ht=s.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Qt=s.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,$t=s.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Wt=s.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,Kt=s.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Yt=s.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Xt=s.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Jt=s.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Zt=s.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,ea=s.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,ta=s.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,aa=s.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,ra=s.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,na=s.default`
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
`,oa=s.default`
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
`,ia=s.default`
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
  ${le}
`,sa=s.default`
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
  ${le}
`,ua=s.default`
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
`,pa=s.default`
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
`,la=s.default`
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
  ${U}
`,ca=s.default`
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
`,ya=s.default`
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
`,Sa=s.default`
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
  ${bt}
`,da=s.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ia=s.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,ba=s.default`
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
  ${le}
`,ga=s.default`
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
  ${U}
  ${De}
`,Ma=s.default`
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
  ${U}
`,ma=s.default`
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
`,Ra=(t,o,e,r)=>t();function Ue(t,o=Ra){return{createLinkedBranch(e,r,a){return o(n=>t.request({document:gt,variables:e,requestHeaders:{...r,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,r,a){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...r,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,r,a){return o(n=>t.request({document:mt,variables:e,requestHeaders:{...r,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,r,a){return o(n=>t.request({document:Rt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,r,a){return o(n=>t.request({document:At,variables:e,requestHeaders:{...r,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,r,a){return o(n=>t.request({document:Pt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,r,a){return o(n=>t.request({document:Et,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,r,a){return o(n=>t.request({document:Ct,variables:e,requestHeaders:{...r,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,r,a){return o(n=>t.request({document:Dt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,r,a){return o(n=>t.request({document:ft,variables:e,requestHeaders:{...r,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,r,a){return o(n=>t.request({document:xt,variables:e,requestHeaders:{...r,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,r,a){return o(n=>t.request({document:Ut,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,r,a){return o(n=>t.request({document:_t,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,r,a){return o(n=>t.request({document:vt,variables:e,requestHeaders:{...r,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,r,a){return o(n=>t.request({document:ht,variables:e,requestHeaders:{...r,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,r,a){return o(n=>t.request({document:Tt,variables:e,requestHeaders:{...r,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,r,a){return o(n=>t.request({document:wt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,r,a){return o(n=>t.request({document:Bt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,r,a){return o(n=>t.request({document:Ot,variables:e,requestHeaders:{...r,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,r,a){return o(n=>t.request({document:Lt,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,r,a){return o(n=>t.request({document:Vt,variables:e,requestHeaders:{...r,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,r,a){return o(n=>t.request({document:qt,variables:e,requestHeaders:{...r,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,r,a){return o(n=>t.request({document:Nt,variables:e,requestHeaders:{...r,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,r,a){return o(n=>t.request({document:Ft,variables:e,requestHeaders:{...r,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,r,a){return o(n=>t.request({document:jt,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,r,a){return o(n=>t.request({document:kt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,r,a){return o(n=>t.request({document:zt,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,r,a){return o(n=>t.request({document:Gt,variables:e,requestHeaders:{...r,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,r,a){return o(n=>t.request({document:Ht,variables:e,requestHeaders:{...r,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,r,a){return o(n=>t.request({document:Qt,variables:e,requestHeaders:{...r,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,r,a){return o(n=>t.request({document:$t,variables:e,requestHeaders:{...r,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,r,a){return o(n=>t.request({document:Wt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,r,a){return o(n=>t.request({document:Kt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,r,a){return o(n=>t.request({document:Yt,variables:e,requestHeaders:{...r,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,r,a){return o(n=>t.request({document:Xt,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,r,a){return o(n=>t.request({document:Jt,variables:e,requestHeaders:{...r,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,r,a){return o(n=>t.request({document:Zt,variables:e,requestHeaders:{...r,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,r,a){return o(n=>t.request({document:ea,variables:e,requestHeaders:{...r,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,r,a){return o(n=>t.request({document:ta,variables:e,requestHeaders:{...r,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:aa,variables:e,requestHeaders:{...r,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,r,a){return o(n=>t.request({document:ra,variables:e,requestHeaders:{...r,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,r,a){return o(n=>t.request({document:na,variables:e,requestHeaders:{...r,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,r,a){return o(n=>t.request({document:oa,variables:e,requestHeaders:{...r,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,r,a){return o(n=>t.request({document:ia,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,r,a){return o(n=>t.request({document:sa,variables:e,requestHeaders:{...r,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,r,a){return o(n=>t.request({document:ua,variables:e,requestHeaders:{...r,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,r,a){return o(n=>t.request({document:pa,variables:e,requestHeaders:{...r,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,r,a){return o(n=>t.request({document:la,variables:e,requestHeaders:{...r,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,r,a){return o(n=>t.request({document:ca,variables:e,requestHeaders:{...r,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,r,a){return o(n=>t.request({document:ya,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,r,a){return o(n=>t.request({document:Sa,variables:e,requestHeaders:{...r,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,r,a){return o(n=>t.request({document:da,variables:e,requestHeaders:{...r,...n},signal:a}),"addStar","mutation",e)},removeStar(e,r,a){return o(n=>t.request({document:Ia,variables:e,requestHeaders:{...r,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,r,a){return o(n=>t.request({document:ba,variables:e,requestHeaders:{...r,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,r,a){return o(n=>t.request({document:ga,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,r,a){return o(n=>t.request({document:Ma,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,r,a){return o(n=>t.request({document:ma,variables:e,requestHeaders:{...r,...n},signal:a}),"getViewerStatsDetails","query",e)}}}var ce=null,ye=null,we=null,Aa=(0,ve.getPreferenceValues)();function Pa({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;we=t,ce=Ue(new Te.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),ye=new _e.Octokit({auth:t})}var Be=he.OAuthService.github({personalAccessToken:Aa.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Pa});function E(){if(!ce||!ye)throw new Error("GitHub clients not initialized");return{github:ce,octokit:ye,token:we}}var H=require("@raycast/api");var l=require("@raycast/api"),F=require("@raycast/utils"),Je=require("react");var m=require("@raycast/api"),He=require("@raycast/utils"),Qe=require("date-fns");var Oe=require("@raycast/api"),Ea=require("lodash");var K=require("@raycast/api");function _(t){return t?{icon:{source:t.avatarUrl??K.Icon.Person,mask:K.Image.Mask.Circle},text:(t.name?t.name:t.login)??"-"}:{icon:K.Icon.Person,text:"Unknown"}}function Le(t){return[...new Map(t.map(o=>[o.id,o])).values()]}function Ve(t){return t?.filter(o=>typeof o=="object"&&o!==null&&"id"in o)??[]}function G(t,o,{suffix:e="s",withNumber:r=!1}={}){let a=`${o}${t!==1?e:""}`;return r?`${t} ${a}`:a}var B=require("@raycast/api");function ne(t){return t.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:B.Color.SecondaryText},text:"Closed as not planned",color:B.Color.Purple}:t.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:B.Color.Purple},text:"Closed as completed",color:B.Color.Purple}:t.closed?{icon:{source:"issue-closed.svg",tintColor:B.Color.Purple},text:"Closed",color:B.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:B.Color.Green},text:"Open",color:B.Color.Green}}function oe(t){return _(t.author)}var qe=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],Ne="sort:updated-desc",Ca=/\brepo:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\b/i,Da=/(?:https?:\/\/github\.com\/)?([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/issues\/|#)(\d+)\b/i,fa=/\b(?:repo|author|assignee|mentions|commenter|involves|team|label|milestone|project|status|head|base|language|is|type|state|user|org|sort|archived|no|review|draft|created|updated|closed|linked|in|comments|interactions|reactions):[^\s]+/gi;function Fe(t,o){let e=t.match(Da);if(e)return{owner:e[1],name:e[2],issueNumber:Number.parseInt(e[3],10)};let r=t.match(Ca),a=o?.replace(/^repo:/,""),n=r?`${r[1]}/${r[2]}`:a?.includes("/")?a:null;if(!n)return null;let d=t.replace(fa," ").replace(/\s+/g," ").trim().match(/^#?(\d+)$/)??t.match(/(?:^|\s)#(\d+)(?:\s|$)/);if(!d)return null;let[p,y]=n.split("/");return!p||!y?null:{owner:p,name:y,issueNumber:Number.parseInt(d[1],10)}}function je(t){return t.replace(/(^|\s)#(\d+)(?=\s|$)/g,"$1$2").trim()}var ke=require("@raycast/utils");function v(){let{github:t}=E(),{data:o}=(0,ke.useCachedPromise)(async()=>(await t.getViewer()).viewer);return o}var i=require("@raycast/api"),ie=require("@raycast/utils"),se=require("react");function C(t){return t?.response?.errors?t.response.errors[0].message:t instanceof Error?t.message:String(t)}var D=require("@raycast/api"),h=require("react/jsx-runtime"),Ge=({sortQuery:t,setSortQuery:o,data:e})=>o?(0,h.jsxs)(D.ActionPanel.Submenu,{title:"Sort by",icon:D.Icon.ArrowUp,shortcut:D.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,h.jsx)(ze,{title:r,value:a,sortQuery:t??"",setSortQuery:o},a||"relevance")),e.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,h.jsx)(D.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,h.jsx)(ze,{title:r,value:a,sortQuery:t??"",setSortQuery:o},a))})]}):(0,h.jsx)(h.Fragment,{}),ze=({title:t,value:o,sortQuery:e,setSortQuery:r})=>(0,h.jsx)(D.Action,{title:t,icon:e===o?{source:D.Icon.CheckCircle,tintColor:D.Color.Green}:D.Icon.Circle,onAction:()=>r(o)});var c=require("react/jsx-runtime");function Y({issue:t,mutateList:o,mutateDetail:e,children:r,setSortQuery:a,sortQuery:n}){let{github:S}=E(),d=v();async function p(){o&&await o(),e&&await e()}async function y(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Reopening issue #${t.number}`}),await S.reopenIssue({nodeId:t.id}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} is now open`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed reopening issue",message:C(u)})}}async function P(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing issue #${t.number} as completed`}),await S.closeIssue({nodeId:t.id,stateReason:"COMPLETED"}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} closed as completed`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing issue as completed",message:C(u)})}}async function I(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Closing issue #${t.number} as not planned`}),await S.closeIssue({nodeId:t.id,stateReason:"NOT_PLANNED"}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:`Issue #${t.number} closed as not planned`})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed closing issue as not planned",message:C(u)})}}async function L(u){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Assigning to me"});let b=t.assignees.nodes?.filter(M=>!!M).map(M=>M?.id)??[];await S.changeIssueAssignees({issueId:t.id,assigneeIds:[...b,u]}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Assigned to me"})}catch(b){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed assigning to me",message:C(b)})}}async function k(u){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Un-assigning from me"});let b=t.assignees.nodes?.filter(M=>!!M).map(M=>M?.id)??[];await S.changeIssueAssignees({issueId:t.id,assigneeIds:b?.filter(M=>M!==u)}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Un-assigned from me"})}catch(b){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed un-assigning from me",message:C(b)})}}async function w(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:`Creating branch for issue #${t.number}`});let u=t.repository.defaultBranchRef?.target?.oid;if(!u)throw new Error("Repository default branch commit SHA is unavailable");let M=(await S.createLinkedBranch({input:{issueId:t.id,oid:u}})).createLinkedBranch?.linkedBranch?.ref?.name;await p(),M&&await(0,i.showToast)({style:i.Toast.Style.Success,title:`${M} is created`,primaryAction:{title:"Copy Branch Name",shortcut:i.Keyboard.Shortcut.Common.Copy,onAction:()=>i.Clipboard.copy(M)}})}catch(u){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed creating a branch",message:C(u)})}}async function z(u,b){if(await(0,i.confirmAlert)({icon:i.Icon.Trash,title:"Delete the branch",message:`${b} will be deleted. Are you sure you want to proceed with the action?`,primaryAction:{title:"Confirm",style:i.Alert.ActionStyle.Destructive}}))try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Deleting a branch"}),await S.deleteLinkedBranch({input:{linkedBranchId:u}}),await p(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Deleted the branch"})}catch(M){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed deleting the branch",message:C(M)})}}let Q=_(d),q=t.assignees.nodes?.some(u=>u?.isViewer),x=t.linkedBranches?.nodes?.length?t.linkedBranches.nodes[0]:null;return(0,c.jsxs)(i.ActionPanel,{title:`#${t.number} in ${t.repository.nameWithOwner}`,children:[r,(0,c.jsx)(i.Action.OpenInBrowser,{url:t.url}),(0,c.jsxs)(i.ActionPanel.Section,{children:[d?(0,c.jsx)(i.Action,{title:q?"Unassign from Me":"Assign to Me",icon:Q.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>q?k(d.id):L(d.id)}):null,(0,c.jsx)(xa,{issue:t,mutate:p}),(0,c.jsx)(Ua,{issue:t,mutate:p}),x?null:(0,c.jsx)(i.Action,{title:"Create Issue Branch",icon:{source:"branch.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"b"},Windows:{modifiers:["ctrl","shift"],key:"b"}},onAction:()=>w()}),(0,c.jsx)(_a,{issue:t,mutate:p})]}),(0,c.jsx)(i.ActionPanel.Section,{children:t.closed?(0,c.jsx)(i.Action,{title:"Reopen Issue",icon:{source:"issue-reopened.svg",tintColor:i.Color.Green},onAction:y}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i.Action,{title:"Close Issue as Completed",style:i.Action.Style.Destructive,icon:{source:"issue-closed.svg",tintColor:i.Color.Red},onAction:P}),(0,c.jsx)(i.Action,{title:"Close Issue as Not Planned",style:i.Action.Style.Destructive,icon:{source:"skip.svg",tintColor:i.Color.Red},onAction:I}),x?(0,c.jsx)(i.Action,{title:"Delete Issue Branch",style:i.Action.Style.Destructive,icon:{source:"branch.svg",tintColor:i.Color.Red},onAction:()=>z(x?.id||"",x.ref?.name??"")}):null]})}),(0,c.jsxs)(i.ActionPanel.Section,{children:[(0,c.jsx)(i.Action.CopyToClipboard,{content:t.number,title:"Copy Issue Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,c.jsx)(i.Action.CopyToClipboard,{content:t.url,title:"Copy Issue URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,c.jsx)(i.Action.CopyToClipboard,{content:t.title,title:"Copy Issue Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,c.jsx)(i.Action.CopyToClipboard,{content:`[${t.title}](${t.url})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}}),x?.ref?.name?(0,c.jsx)(i.Action.CopyToClipboard,{content:x.ref?.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null]}),(0,c.jsxs)(i.ActionPanel.Section,{children:[(0,c.jsx)(Ge,{data:qe,sortQuery:n,setSortQuery:a}),(0,c.jsx)(i.Action,{icon:i.Icon.ArrowClockwise,title:"Refresh",onAction:p,shortcut:i.Keyboard.Shortcut.Common.Refresh})]})]})}function xa({issue:t,mutate:o}){let{github:e}=E(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:S}=(0,ie.useCachedPromise)(async p=>e.repositoryCollaboratorsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function d({id:p,text:y}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding assignee",message:y});let P=n?.repository?.issue?.assignees.nodes?.filter(I=>!!I).map(I=>I?.id)??[];await e.changeIssueAssignees({issueId:t.id,assigneeIds:[...P,p]}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added assignee",message:y})}catch(P){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding assignee",message:C(P)})}}return(0,c.jsx)(i.ActionPanel.Submenu,{title:"Add Assignee",icon:i.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:S?(0,c.jsx)(i.Action,{title:"Loading\u2026"}):n?.repository?.collaborators?.nodes?.map(p=>{if(!p)return null;let y=_(p);return(0,c.jsx)(i.Action,{title:y.text,icon:y.icon,onAction:()=>d({id:p.id,text:y.text})},p.id)})})}function Ua({issue:t,mutate:o}){let{github:e}=E(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:S}=(0,ie.useCachedPromise)(async p=>e.repositoryProjectsForIssues({owner:p.repository.owner.login,name:p.repository.name,issueNumber:p.number}),[t],{execute:r});async function d({id:p,text:y}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Adding to project",message:y}),await e.addIssueToProject({issueId:t.id,projectId:p}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Added to project",message:y})}catch(P){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed adding to project",message:C(P)})}}return(0,c.jsx)(i.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:S?(0,c.jsx)(i.Action,{title:"Loading\u2026"}):n?.repository?.projectsV2.nodes?.map(p=>p?(0,c.jsx)(i.Action,{title:p.title,onAction:()=>d({id:p.id,text:p.title})},p.id):null)})}function _a({issue:t,mutate:o}){let{github:e}=E(),[r,a]=(0,se.useState)(!1),{data:n,isLoading:S}=(0,ie.useCachedPromise)(async y=>e.milestonesForRepository({owner:y.repository.owner.login,name:y.repository.name}),[t],{execute:r});async function d(){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Removing milestone"}),await e.changeIssueMilestone({issueId:t.id,milestoneId:null}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Removed milestone"})}catch(y){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed removing milestone",message:C(y)})}}async function p({id:y,text:P}){try{await(0,i.showToast)({style:i.Toast.Style.Animated,title:"Setting milestone",message:P}),await e.changeIssueMilestone({issueId:t.id,milestoneId:y}),await o(),await(0,i.showToast)({style:i.Toast.Style.Success,title:"Milestone set",message:P})}catch(I){await(0,i.showToast)({style:i.Toast.Style.Failure,title:"Failed setting milestone",message:C(I)})}}return(0,c.jsx)(i.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:i.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:S?(0,c.jsx)(i.Action,{title:"Loading\u2026"}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i.Action,{title:"No Milestone",onAction:()=>d()}),n?.repository?.milestones?.nodes?.map(y=>y?(0,c.jsx)(i.Action,{title:y.title,onAction:()=>p({id:y.id,text:y.title}),autoFocus:t.milestone?.id===y.id},y.id):null)]})})}var R=require("react/jsx-runtime");function X({initialIssue:t,mutateList:o}){let{github:e}=E(),r=v(),{data:a,isLoading:n,mutate:S}=(0,He.useCachedPromise)(async I=>(await e.issueDetails({nodeId:I})).node,[t.id],{initialData:t}),d=`# ${a.title}`;a?.body&&(d+=`

${a.body}`);let p=ne(a),y=oe(a),P=a.linkedBranches.nodes?.length?a.linkedBranches.nodes[0]?.ref?.name:null;return(0,R.jsx)(m.Detail,{isLoading:n,markdown:d,navigationTitle:`#${a.number}`,metadata:(0,R.jsxs)(m.Detail.Metadata,{children:[(0,R.jsx)(m.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,R.jsx)(m.Detail.Metadata.TagList,{title:"Status",children:(0,R.jsx)(m.Detail.Metadata.TagList.Item,{...p})}),P?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Branch",icon:{source:"branch.svg",tintColor:m.Color.PrimaryText},text:P}):null,a.updatedAt?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Updated",text:(0,Qe.format)(new Date(a.updatedAt),"dd MMM")}):null,(0,R.jsx)(m.Detail.Metadata.Label,{title:"Author",...y}),a.assignees&&a.assignees.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:G(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(I=>{if(!I)return null;let L=_(I);return(0,R.jsx)(m.Detail.Metadata.TagList.Item,{...L},I.id)})}):null,a.labels&&a.labels.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:G(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(I=>I?(0,R.jsx)(m.Detail.Metadata.TagList.Item,{text:I.name,color:I.color},I.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,R.jsx)(m.Detail.Metadata.TagList,{title:G(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(I=>I?(0,R.jsx)(m.Detail.Metadata.TagList.Item,{text:I.title},I.id):null)}):null,a.milestone?(0,R.jsx)(m.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,R.jsx)(Y,{issue:a,viewer:r,mutateList:o,mutateDetail:S})})}var $e=require("@raycast/utils");var ue=(0,$e.withAccessToken)(Be);var Ye=require("@raycast/utils");var de=require("node:child_process");var Ke=require("node:util"),f=require("@raycast/api"),va=require("@raycast/utils");function Se(t){return[...t.userLogin?[`user:${t.userLogin}`]:[],...(t.orgLogins??[]).filter(e=>!!e).map(e=>`org:${e}`)].join(" ")}var Qr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:f.Color.PrimaryText},shortcut:f.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:f.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:f.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:f.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:f.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:f.Color.PrimaryText}}];var ha=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],Ta=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],wa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],$r=ha[0].value,Wr=Ta[0].value,Kr=wa[0].value;var Yr=(0,Ke.promisify)(de.execFile);var J="\x1B",We="\x07",Xr=new RegExp(`${J}][^${We}${J}]*(?:${We}|${J}\\\\)`,"g"),Jr=new RegExp(`${J}\\[[0-9;?]*[A-Za-z]`,"g"),Zr=new RegExp(`${J}\\([0-9A-Za-z]`,"g");function Xe(){let{github:t}=E(),r=["user:@me",...v()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,Ye.useCachedPromise)(async a=>{let S=(await Promise.allSettled(a.split(" ").map(d=>t.searchRepositories({query:`${d} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(d=>d.status==="fulfilled"?d.value.search.nodes:[]);return[...new Map(S.map(d=>[d.id,d])).values()].sort((d,p)=>new Date(p.updatedAt).getTime()-new Date(d.updatedAt).getTime())},[r])}var g=require("react/jsx-runtime");function Ie({draftValues:t}){let{push:o}=(0,l.useNavigation)(),{data:e}=Xe(),{github:r}=E(),{openInBrowserAfterCreate:a}=(0,l.getPreferenceValues)(),{handleSubmit:n,itemProps:S,values:d,setValue:p,reset:y,focus:P}=(0,F.useForm)({async onSubmit(u){let b=await(0,l.showToast)({style:l.Toast.Style.Animated,title:"Creating issue"});try{let N=(await r.createIssue({repositoryId:u.repository,title:u.title,body:u.description,assigneeIds:u.assignees,labelIds:u.labels,milestoneId:u.milestone||null,issueTypeId:u.issueType||null}))?.createIssue?.issue;if(N&&(await Promise.all(u.projects.map(rt=>r.addIssueToProject({issueId:N.id,projectId:rt}))),b.style=l.Toast.Style.Success,b.title="Created issue",b.primaryAction={title:"Open Issue",shortcut:l.Keyboard.Shortcut.Common.OpenWith,onAction:()=>o((0,g.jsx)(X,{initialIssue:N}))},b.secondaryAction={title:"Copy URL",shortcut:l.Keyboard.Shortcut.Common.Copy,onAction:()=>l.Clipboard.copy(N.url)},a))try{await(0,l.open)(N.url)}catch{}y({title:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:"",issueType:""}),P("repository")}catch(M){b.style=l.Toast.Style.Failure,b.title="Failed creating issue",b.message=C(M)}},initialValues:{repository:t?.repository??"",title:t?.title??"",description:t?.description??"",reviewers:t?.reviewers??[],assignees:t?.assignees??[],labels:t?.labels??[],projects:t?.projects??[],milestone:t?.milestone??"",issueType:t?.issueType??""},validation:{repository:F.FormValidation.Required,title:F.FormValidation.Required}}),{data:I}=(0,F.useCachedPromise)(u=>{let b=e?.find(M=>M.id===u);return b?r.dataForRepository({owner:b.owner.login,name:b.name}):Promise.resolve(null)},[d.repository],{execute:!!d.repository}),L=I?.repository?.collaborators?.nodes,k=I?.repository?.labels?.nodes,w=I?.repository?.projectsV2?.nodes??[],z=I?.repository?.owner?.__typename==="Organization"?I.repository.owner.projectsV2?.nodes??[]:[],Q=[...w,...z].filter((u,b,M)=>u?M.findIndex(N=>N?.id===u.id)===b:!1),q=I?.repository?.milestones?.nodes,x=I?.repository?.issueTypes?.nodes?.filter(u=>u&&u.isEnabled);return(0,Je.useEffect)(()=>{p("description",""),p("assignees",[]),p("labels",[]),p("projects",[]),p("milestone",""),p("issueType","")},[d.repository]),(0,g.jsxs)(l.Form,{actions:(0,g.jsx)(l.ActionPanel,{children:(0,g.jsx)(l.Action.SubmitForm,{onSubmit:n,title:"Create Issue"})}),enableDrafts:!0,children:[(0,g.jsx)(l.Form.Dropdown,{...S.repository,title:"Repository",storeValue:!0,children:e?.map(u=>(0,g.jsx)(l.Form.Dropdown.Item,{title:u.nameWithOwner,value:u.id,icon:{source:u.owner.avatarUrl,mask:l.Image.Mask.Circle}},u.id))}),(0,g.jsx)(l.Form.Separator,{}),(0,g.jsx)(l.Form.TextField,{...S.title,title:"Title",placeholder:"Issue title"}),(0,g.jsx)(l.Form.TextArea,{...S.description,placeholder:"Issue description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,g.jsx)(l.Form.TagPicker,{...S.assignees,title:"Assignees",children:L?.map(u=>{if(!u)return null;let b=_(u);return(0,g.jsx)(l.Form.TagPicker.Item,{icon:b.icon,title:b.text,value:u.id},u.id)})}),(0,g.jsx)(l.Form.TagPicker,{...S.labels,title:"Labels",children:k?.map(u=>u?(0,g.jsx)(l.Form.TagPicker.Item,{title:u.name,value:u.id,icon:{source:l.Icon.Dot,tintColor:u.color}},u.id):null)}),(0,g.jsx)(l.Form.TagPicker,{...S.projects,title:"Projects",children:Q?.map(u=>u?(0,g.jsx)(l.Form.TagPicker.Item,{title:u.title,value:u.id},u.id):null)}),(0,g.jsxs)(l.Form.Dropdown,{...S.issueType,title:"Issue Type",children:[(0,g.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),x?.map(u=>u?(0,g.jsx)(l.Form.Dropdown.Item,{icon:{source:l.Icon.Dot,tintColor:u.color},title:u.name,value:u.id},u.id):null)]}),(0,g.jsxs)(l.Form.Dropdown,{...S.milestone,title:"Milestone",children:[(0,g.jsx)(l.Form.Dropdown.Item,{value:"",title:"None"}),q?.map(u=>u?(0,g.jsx)(l.Form.Dropdown.Item,{title:u.title,value:u.id},u.id):null)]})]})}var Sn=ue(Ie);var Z=require("react/jsx-runtime");function be(){return(0,Z.jsx)(H.List.EmptyView,{title:"No issues found",actions:(0,Z.jsx)(H.ActionPanel,{children:(0,Z.jsx)(H.Action.Push,{title:"Create Issue",target:(0,Z.jsx)(Ie,{})})})})}var O=require("@raycast/api"),Ze=require("date-fns");var ee=require("react/jsx-runtime");function ge({issue:t,viewer:o,mutateList:e,sortQuery:r,setSortQuery:a}){let n=new Date(t.updatedAt),S=oe(t),d=ne(t),p=[{date:n,tooltip:`Updated: ${(0,Ze.format)(n,"EEEE d MMMM yyyy 'at' HH:mm")}`},{icon:S.icon,tooltip:`Author: ${S.text}`}];t.comments.totalCount>0&&p.unshift({text:`${t.comments.totalCount}`,icon:O.Icon.Bubble}),t.linkedBranches?.nodes?.length&&p.unshift({icon:{source:"branch.svg",tintColor:O.Color.SecondaryText},tooltip:t.linkedBranches.nodes[0]?.ref?.name});let y=[`${t.number}`];return t.author?.login&&y.push(t.author.login),(0,ee.jsx)(O.List.Item,{title:t.title,subtitle:{value:`#${t.number}`,tooltip:`Repository: ${t.repository.nameWithOwner}`},icon:{value:d.icon,tooltip:`Status: ${d.text}`},keywords:y,accessories:p,actions:(0,ee.jsx)(Y,{issue:t,mutateList:e,viewer:o,sortQuery:r,setSortQuery:a,children:(0,ee.jsx)(O.Action.Push,{title:"Show Details",icon:O.Icon.Sidebar,target:(0,ee.jsx)(X,{initialIssue:t,viewer:o,mutateList:e})})})},t.id)}var V=require("@raycast/api"),Ba=Ae(require("react")),tt=require("react/jsx-runtime");function Oa(t){let o=t.min||1,e=t.max||100,r=t.default||10,n=(0,V.getPreferenceValues)()[t.name]||"",S=Number(n);return isNaN(S)||S<o||S>e?r:S}function et(){return Math.min(Oa({name:"numberOfResults",default:50}),25)}var A=require("@raycast/api");var T=require("react/jsx-runtime");function Me(t){let o=v(),e=o?.organizations?.nodes?.filter(n=>n!=null)??[],r=e.map(n=>n.login),a=e.length>1;return(0,T.jsxs)(A.List.Dropdown,{tooltip:"Filter Repositories",onChange:t.onFilterChange,storeValue:!0,children:[(0,T.jsxs)(A.List.Dropdown.Section,{children:[(0,T.jsx)(A.List.Dropdown.Item,{title:"All Repositories",icon:A.Icon.List,value:""}),o&&e.length>0?(0,T.jsx)(A.List.Dropdown.Item,{title:"My Repositories",icon:A.Icon.Person,value:Se({userLogin:o.login,orgLogins:r})}):null,a?(0,T.jsx)(A.List.Dropdown.Item,{title:"My Organizations",icon:A.Icon.Building,value:Se({orgLogins:r})}):null]}),(0,T.jsxs)(A.List.Dropdown.Section,{children:[o?(0,T.jsx)(A.List.Dropdown.Item,{icon:{source:o.avatarUrl??A.Icon.PersonCircle,mask:A.Image.Mask.Circle},title:o.login,value:`user:${o.login}`}):null,e.map(n=>(0,T.jsx)(A.List.Dropdown.Item,{icon:{source:n.avatarUrl??A.Icon.PersonCircle,mask:A.Image.Mask.Circle},title:n.login,value:`org:${n.login}`},n.login))]})]})}var j=require("react/jsx-runtime");function La(){let{github:t}=E(),o=v(),{defaultSearchTerms:e}=(0,te.getPreferenceValues)(),[r,a]=(0,me.useState)((0,at.trim)(e)+" "),[n,S]=(0,pe.useCachedState)("sort-query",Ne,{cacheNamespace:"github-search-issue"}),[d,p]=(0,me.useState)(null),{data:y,isLoading:P,mutate:I,pagination:L}=(0,pe.useCachedPromise)((w,z,Q)=>async({cursor:q})=>{if(!q){let u=Fe(`${z??""} ${w}`);if(u)try{let b=await t.issueByNumber(u);if(b.repository?.issue)return{data:[b.repository.issue],hasMore:!1}}catch{}}let x=await t.searchIssues({numberOfItems:et(),query:`is:issue archived:false ${Q} ${z??""} ${je(w)}`,after:q});return{data:Ve(x.search.nodes),hasMore:x.search.pageInfo.hasNextPage,cursor:x.search.pageInfo.endCursor??void 0}},[r,d,n],{keepPreviousData:!0}),k=Le(y??[]);return(0,j.jsxs)(te.List,{isLoading:P,searchBarPlaceholder:"Search issues, or owner/repo#123",searchBarAccessory:(0,j.jsx)(Me,{onFilterChange:p}),searchText:r,onSearchTextChange:a,throttle:!0,pagination:L,children:[y?(0,j.jsx)(te.List.Section,{title:r?"Search Results":"Created Recently",subtitle:G(k.length,"issue",{withNumber:!0}),children:k.map(w=>(0,j.jsx)(ge,{issue:w,viewer:o,mutateList:I,sortQuery:n,setSortQuery:S},w.id))}):null,(0,j.jsx)(be,{})]})}var Va=ue(La);
