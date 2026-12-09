"use strict";var Nt=Object.create;var de=Object.defineProperty;var Ft=Object.getOwnPropertyDescriptor;var jt=Object.getOwnPropertyNames;var kt=Object.getPrototypeOf,zt=Object.prototype.hasOwnProperty;var Gt=(e,i)=>{for(var t in i)de(e,t,{get:i[t],enumerable:!0})},He=(e,i,t,r)=>{if(i&&typeof i=="object"||typeof i=="function")for(let a of jt(i))!zt.call(e,a)&&a!==t&&de(e,a,{get:()=>i[a],enumerable:!(r=Ft(i,a))||r.enumerable});return e};var Qe=(e,i,t)=>(t=e!=null?Nt(kt(e)):{},He(i||!e||!e.__esModule?de(t,"default",{value:e,enumerable:!0}):t,e)),Ht=e=>He(de({},"__esModule",{value:!0}),e);var Cr={};Gt(Cr,{PullRequestForm:()=>Lt,default:()=>Er});module.exports=Ht(Cr);var b=require("@raycast/api"),V=require("@raycast/utils"),W=require("react");var et=require("@octokit/rest"),tt=require("@raycast/api"),at=require("@raycast/utils"),rt=require("graphql-request");var u=Qe(require("graphql-tag")),re=u.default`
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
`,Qt=u.default`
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
  ${re}
`,N=u.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,ne=u.default`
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
  ${N}
`,Se=u.default`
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
  ${ne}
  ${re}
  ${N}
`,$t=u.default`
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
  ${ne}
  ${re}
  ${N}
`,$e=u.default`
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
`,We=u.default`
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
`,Ke=u.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Wt=u.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,Ye=u.default`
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
  ${ne}
  ${Wt}
`,Xe=u.default`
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
  ${re}
  ${ne}
  ${N}
`,Kt=u.default`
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
  ${re}
  ${ne}
  ${N}
`,Yt=u.default`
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
`,Ze=u.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,_e=u.default`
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
`,Xt=u.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Zt=u.default`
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
`,Jt=u.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,ea=u.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,ta=u.default`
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
  ${Qt}
`,aa=u.default`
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
`,ra=u.default`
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
  ${N}
`,na=u.default`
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
`,oa=u.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${$t}
`,ia=u.default`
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
  ${Se}
`,sa=u.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${Se}
`,ua=u.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,pa=u.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,la=u.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ca=u.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ya=u.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,da=u.default`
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
  ${Se}
`,Sa=u.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${$e}
`,ba=u.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${We}
`,Ia=u.default`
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
  ${$e}
  ${We}
`,ga=u.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Ke}
`,Ma=u.default`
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
  ${Ke}
`,ma=u.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ra=u.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${Ye}
`,Aa=u.default`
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
  ${Xe}
`,Pa=u.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Kt}
`,Ea=u.default`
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
  ${N}
`,Ca=u.default`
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
`,Da=u.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Yt}
`,fa=u.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,xa=u.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ua=u.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,_a=u.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,va=u.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,ha=u.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ta=u.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,wa=u.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Oa=u.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Ba=u.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,qa=u.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,La=u.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Va=u.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Na=u.default`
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
`,Fa=u.default`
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
  ${Xe}
`,ja=u.default`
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
  ${_e}
`,ka=u.default`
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
  ${_e}
`,za=u.default`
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
`,Ga=u.default`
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
`,Ha=u.default`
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
  ${Ze}
  ${N}
`,Qa=u.default`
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
  ${Ze}
`,$a=u.default`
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
  ${Se}
`,Wa=u.default`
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
  ${Xt}
`,Ka=u.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ya=u.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Xa=u.default`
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
  ${_e}
`,Za=u.default`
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
  ${N}
  ${Ye}
`,Ja=u.default`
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
  ${N}
`,er=u.default`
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
`,tr=(e,i,t,r)=>e();function Je(e,i=tr){return{createLinkedBranch(t,r,a){return i(o=>e.request({document:Zt,variables:t,requestHeaders:{...r,...o},signal:a}),"createLinkedBranch","mutation",t)},createRef(t,r,a){return i(o=>e.request({document:Jt,variables:t,requestHeaders:{...r,...o},signal:a}),"createRef","mutation",t)},deleteLinkedBranch(t,r,a){return i(o=>e.request({document:ea,variables:t,requestHeaders:{...r,...o},signal:a}),"deleteLinkedBranch","mutation",t)},searchDiscussions(t,r,a){return i(o=>e.request({document:ta,variables:t,requestHeaders:{...r,...o},signal:a}),"searchDiscussions","query",t)},getGitHubDiscussionNumber(t,r,a){return i(o=>e.request({document:aa,variables:t,requestHeaders:{...r,...o},signal:a}),"getGitHubDiscussionNumber","query",t)},repositoryCollaboratorsForIssues(t,r,a){return i(o=>e.request({document:ra,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForIssues","query",t)},repositoryProjectsForIssues(t,r,a){return i(o=>e.request({document:na,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForIssues","query",t)},issueDetails(t,r,a){return i(o=>e.request({document:oa,variables:t,requestHeaders:{...r,...o},signal:a}),"issueDetails","query",t)},searchIssues(t,r,a){return i(o=>e.request({document:ia,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssues","query",t)},issueByNumber(t,r,a){return i(o=>e.request({document:sa,variables:t,requestHeaders:{...r,...o},signal:a}),"issueByNumber","query",t)},closeIssue(t,r,a){return i(o=>e.request({document:ua,variables:t,requestHeaders:{...r,...o},signal:a}),"closeIssue","mutation",t)},reopenIssue(t,r,a){return i(o=>e.request({document:pa,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenIssue","mutation",t)},changeIssueAssignees(t,r,a){return i(o=>e.request({document:la,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueAssignees","mutation",t)},changeIssueMilestone(t,r,a){return i(o=>e.request({document:ca,variables:t,requestHeaders:{...r,...o},signal:a}),"changeIssueMilestone","mutation",t)},addIssueToProject(t,r,a){return i(o=>e.request({document:ya,variables:t,requestHeaders:{...r,...o},signal:a}),"addIssueToProject","mutation",t)},createIssue(t,r,a){return i(o=>e.request({document:da,variables:t,requestHeaders:{...r,...o},signal:a}),"createIssue","mutation",t)},searchIssueMentions(t,r,a){return i(o=>e.request({document:Sa,variables:t,requestHeaders:{...r,...o},signal:a}),"searchIssueMentions","query",t)},searchPullRequestMentions(t,r,a){return i(o=>e.request({document:ba,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequestMentions","query",t)},issueOrPullRequestMention(t,r,a){return i(o=>e.request({document:Ia,variables:t,requestHeaders:{...r,...o},signal:a}),"issueOrPullRequestMention","query",t)},searchRepositoryMentions(t,r,a){return i(o=>e.request({document:ga,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryMentions","query",t)},viewerRepositoryMentions(t,r,a){return i(o=>e.request({document:Ma,variables:t,requestHeaders:{...r,...o},signal:a}),"viewerRepositoryMentions","query",t)},changeProjectStatus(t,r,a){return i(o=>e.request({document:ma,variables:t,requestHeaders:{...r,...o},signal:a}),"changeProjectStatus","mutation",t)},projectDetails(t,r,a){return i(o=>e.request({document:Ra,variables:t,requestHeaders:{...r,...o},signal:a}),"projectDetails","query",t)},searchPullRequests(t,r,a){return i(o=>e.request({document:Aa,variables:t,requestHeaders:{...r,...o},signal:a}),"searchPullRequests","query",t)},pullRequestDetails(t,r,a){return i(o=>e.request({document:Pa,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestDetails","query",t)},repositoryCollaboratorsForPullRequests(t,r,a){return i(o=>e.request({document:Ea,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryCollaboratorsForPullRequests","query",t)},repositoryProjectsForPullRequests(t,r,a){return i(o=>e.request({document:Ca,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryProjectsForPullRequests","query",t)},pullRequestCommits(t,r,a){return i(o=>e.request({document:Da,variables:t,requestHeaders:{...r,...o},signal:a}),"pullRequestCommits","query",t)},closePullRequest(t,r,a){return i(o=>e.request({document:fa,variables:t,requestHeaders:{...r,...o},signal:a}),"closePullRequest","mutation",t)},reopenPullRequest(t,r,a){return i(o=>e.request({document:xa,variables:t,requestHeaders:{...r,...o},signal:a}),"reopenPullRequest","mutation",t)},markPullRequestReadyForReview(t,r,a){return i(o=>e.request({document:Ua,variables:t,requestHeaders:{...r,...o},signal:a}),"markPullRequestReadyForReview","mutation",t)},addPullRequestReview(t,r,a){return i(o=>e.request({document:_a,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestReview","mutation",t)},changePullRequestAssignees(t,r,a){return i(o=>e.request({document:va,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestAssignees","mutation",t)},changePullRequestMilestone(t,r,a){return i(o=>e.request({document:ha,variables:t,requestHeaders:{...r,...o},signal:a}),"changePullRequestMilestone","mutation",t)},addPullRequestToProject(t,r,a){return i(o=>e.request({document:Ta,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToProject","mutation",t)},requestReview(t,r,a){return i(o=>e.request({document:wa,variables:t,requestHeaders:{...r,...o},signal:a}),"requestReview","mutation",t)},mergePullRequest(t,r,a){return i(o=>e.request({document:Oa,variables:t,requestHeaders:{...r,...o},signal:a}),"mergePullRequest","mutation",t)},addPullRequestToMergeQueue(t,r,a){return i(o=>e.request({document:Ba,variables:t,requestHeaders:{...r,...o},signal:a}),"addPullRequestToMergeQueue","mutation",t)},removePullRequestFromMergeQueue(t,r,a){return i(o=>e.request({document:qa,variables:t,requestHeaders:{...r,...o},signal:a}),"removePullRequestFromMergeQueue","mutation",t)},enablePullRequestAutoMerge(t,r,a){return i(o=>e.request({document:La,variables:t,requestHeaders:{...r,...o},signal:a}),"enablePullRequestAutoMerge","mutation",t)},disablePullRequestAutoMerge(t,r,a){return i(o=>e.request({document:Va,variables:t,requestHeaders:{...r,...o},signal:a}),"disablePullRequestAutoMerge","mutation",t)},createPullRequest(t,r,a){return i(o=>e.request({document:Na,variables:t,requestHeaders:{...r,...o},signal:a}),"createPullRequest","mutation",t)},initPullRequest(t,r,a){return i(o=>e.request({document:Fa,variables:t,requestHeaders:{...r,...o},signal:a}),"initPullRequest","mutation",t)},searchRepositories(t,r,a){return i(o=>e.request({document:ja,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositories","query",t)},myLatestRepositories(t,r,a){return i(o=>e.request({document:ka,variables:t,requestHeaders:{...r,...o},signal:a}),"myLatestRepositories","query",t)},milestonesForRepository(t,r,a){return i(o=>e.request({document:za,variables:t,requestHeaders:{...r,...o},signal:a}),"milestonesForRepository","query",t)},commentsForPullRequest(t,r,a){return i(o=>e.request({document:Ga,variables:t,requestHeaders:{...r,...o},signal:a}),"commentsForPullRequest","query",t)},dataForRepository(t,r,a){return i(o=>e.request({document:Ha,variables:t,requestHeaders:{...r,...o},signal:a}),"dataForRepository","query",t)},searchRepositoryBranches(t,r,a){return i(o=>e.request({document:Qa,variables:t,requestHeaders:{...r,...o},signal:a}),"searchRepositoryBranches","query",t)},repositoryIssues(t,r,a){return i(o=>e.request({document:$a,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryIssues","query",t)},repositoryReleases(t,r,a){return i(o=>e.request({document:Wa,variables:t,requestHeaders:{...r,...o},signal:a}),"repositoryReleases","query",t)},addStar(t,r,a){return i(o=>e.request({document:Ka,variables:t,requestHeaders:{...r,...o},signal:a}),"addStar","mutation",t)},removeStar(t,r,a){return i(o=>e.request({document:Ya,variables:t,requestHeaders:{...r,...o},signal:a}),"removeStar","mutation",t)},myStarredRepositories(t,r,a){return i(o=>e.request({document:Xa,variables:t,requestHeaders:{...r,...o},signal:a}),"myStarredRepositories","query",t)},getViewer(t,r,a){return i(o=>e.request({document:Za,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewer","query",t)},getViewerStats(t,r,a){return i(o=>e.request({document:Ja,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStats","query",t)},getViewerStatsDetails(t,r,a){return i(o=>e.request({document:er,variables:t,requestHeaders:{...r,...o},signal:a}),"getViewerStatsDetails","query",t)}}}var ve=null,he=null,nt=null,ar=(0,tt.getPreferenceValues)();function rr({token:e,type:i}){let t=i==="personal"?`token ${e}`:`bearer ${e}`;nt=e,ve=Je(new rt.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:t}})),he=new et.Octokit({auth:e})}var ot=at.OAuthService.github({personalAccessToken:ar.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:rr});function x(){if(!ve||!he)throw new Error("GitHub clients not initialized");return{github:ve,octokit:he,token:nt}}var P=require("@raycast/api"),vt=require("@raycast/utils"),ht=require("date-fns");var A=require("@raycast/api"),st=require("lodash");function be(e){switch(e){case"SUCCESS":return{icon:"Check",text:"Success"};case"ERROR":case"FAILURE":return{icon:"Xmark",text:"Failure"};case"PENDING":return{icon:"Clock",text:"Pending"};default:return null}}var oe=require("@raycast/api");function O(e){return e?{icon:{source:e.avatarUrl??oe.Icon.Person,mask:oe.Image.Mask.Circle},text:(e.name?e.name:e.login)??"-"}:{icon:oe.Icon.Person,text:"Unknown"}}function Ie(e){switch(e){case"MERGE":return"Create Merge Commit";case"SQUASH":return"Squash and Merge";case"REBASE":return"Rebase and Merge";default:{let i=e;throw new Error(`Unknown merge method: ${i}`)}}}function we(e){return e.merged?{icon:{source:"pull-request-merged.svg",tintColor:A.Color.Purple},text:"Merged",color:A.Color.Purple}:e.closed?{icon:{source:"pull-request-closed.svg",tintColor:A.Color.Red},text:"Closed",color:A.Color.Red}:e.isDraft?{icon:{source:"pull-request-draft.svg",tintColor:A.Color.SecondaryText},text:"Draft",color:A.Color.SecondaryText}:e.isInMergeQueue?{icon:{source:"pull-request-merge-queue.svg",tintColor:A.Color.Orange},text:"In Merge Queue",color:A.Color.Orange}:{icon:{source:"pull-request-open.svg",tintColor:A.Color.Green},text:"Open",color:A.Color.Green}}function ut(e){return O(e.author)}function pt(e){let i=e.reviewRequests?.nodes?.map(r=>{let a=r?.requestedReviewer;if(a){let o;"userName"in a&&(o=a.userName),"teamName"in a&&(o=a.teamName);let I;"githubUsername"in a&&(I=a.githubUsername);let s;return"userAvatarURL"in a&&(s=a.userAvatarURL),"teamAvatarURL"in a&&(s=a.teamAvatarURL),{id:"id"in a?a.id:"",...O({name:o,login:I,avatarUrl:s})}}}),t=(0,st.uniqBy)(e.reviews?.nodes?.map(r=>({id:r?.author?.id,...O(r?.author)})),"id");return[...i??[],...t??[]]}function lt(e){let i=be(e);return i?{icon:A.Icon[i.icon],tooltip:`Checks: ${i.text}`}:null}function ct(e){switch(e){case"added":return{icon:{source:A.Icon.PlusCircle,tintColor:A.Color.Green},tooltip:"Added"};case"removed":return{icon:{source:A.Icon.MinusCircle,tintColor:A.Color.Red},tooltip:"Removed"};case"renamed":return{icon:{source:A.Icon.ArrowRight,tintColor:A.Color.SecondaryText},tooltip:"Renamed"};case"copied":return{icon:{source:A.Icon.CopyClipboard,tintColor:A.Color.SecondaryText},tooltip:"Copied"};case"unchanged":return{icon:{source:A.Icon.Circle,tintColor:A.Color.SecondaryText},tooltip:"Unchanged"};case"changed":return{icon:{source:A.Icon.Pencil,tintColor:A.Color.Orange},tooltip:"Changed"};default:return{icon:{source:A.Icon.Pencil,tintColor:A.Color.Orange},tooltip:"Modified"}}}var Te=400;function yt(e){let i=e.split(`
`);return i.length<=Te?{patch:e,remainingLines:0}:{patch:i.slice(0,Te).join(`
`),remainingLines:i.length-Te}}var dt=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}];function Q(e,i,{suffix:t="s",withNumber:r=!1}={}){let a=`${i}${e!==1?t:""}`;return r?`${e} ${a}`:a}var St=require("@raycast/utils");function ge(){let{github:e}=x(),{data:i}=(0,St.useCachedPromise)(async()=>(await e.getViewer()).viewer);return i}var n=require("@raycast/api"),J=require("@raycast/utils"),Z=require("react");function f(e){return e?.response?.errors?e.response.errors[0].message:e instanceof Error?e.message:String(e)}var C=require("@raycast/api"),Me=require("@raycast/utils");var F=require("react/jsx-runtime");function Oe({pullRequest:e,mutate:i}){let{github:t}=x(),{pop:r}=(0,C.useNavigation)(),{handleSubmit:a,itemProps:o}=(0,Me.useForm)({async onSubmit(I){try{await(0,C.showToast)({style:C.Toast.Style.Animated,title:"Adding Review"}),await t.addPullRequestReview({nodeId:e.id,body:I.comment,event:I.event}),await i(),r(),await(0,C.showToast)({style:C.Toast.Style.Success,title:"Review added"})}catch(s){await(0,C.showToast)({style:C.Toast.Style.Failure,title:"Failed to add review",message:f(s)})}},validation:{comment:Me.FormValidation.Required}});return(0,F.jsxs)(C.Form,{actions:(0,F.jsx)(C.ActionPanel,{children:(0,F.jsx)(C.Action.SubmitForm,{title:"Submit",icon:C.Icon.Plus,onSubmit:a})}),children:[(0,F.jsx)(C.Form.TextArea,{...o.comment,title:"Comment",placeholder:"Add your comments here (markdown is supported)",enableMarkdown:!0}),(0,F.jsxs)(C.Form.Dropdown,{...o.event,title:"Review Type",children:[(0,F.jsx)(C.Form.Dropdown.Item,{title:"Comment",value:"COMMENT"}),(0,F.jsx)(C.Form.Dropdown.Item,{title:"Approve",value:"APPROVE"}),(0,F.jsx)(C.Form.Dropdown.Item,{title:"Request changes",value:"REQUEST_CHANGES"})]})]})}var Pt=require("node:child_process"),Ve=require("node:fs"),Et=Qe(require("node:path")),Ct=require("node:util"),g=require("@raycast/api"),$=require("@raycast/utils");var qe=require("node:child_process");var It=require("node:util"),B=require("@raycast/api"),nr=require("@raycast/utils");var rn=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:B.Color.PrimaryText},shortcut:B.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:B.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:B.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:B.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:B.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:B.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:B.Color.PrimaryText}}];var or=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],ir=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],sr=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],nn=or[0].value,on=ir[0].value,sn=sr[0].value;var gt=["git","gh"],Mt={git:"Git",gh:"GitHub CLI"};var mt=(e,i,t)=>{let r=t?.gitFlags??[],a=t?.targetDir??"",o=["clone",...r,Le(e,i)];return a&&o.push(a),o},Rt=(e,i)=>{let t=i?.gitFlags??[],r=i?.targetDir??"",a=["repo","clone",e];return r&&a.push(r),t.length>0&&a.push("--",...t),a},Be=(0,It.promisify)(qe.execFile),ur=["/gh","\\gh","/gh.exe","\\gh.exe"],ie="\x1B",bt="\x07",pr=new RegExp(`${ie}][^${bt}${ie}]*(?:${bt}|${ie}\\\\)`,"g"),lr=new RegExp(`${ie}\\[[0-9;?]*[A-Za-z]`,"g"),cr=new RegExp(`${ie}\\([0-9A-Za-z]`,"g");function yr(e){let i=e.replace(pr,"").replace(lr,"").replace(cr,"");for(let t of i.split(/\r?\n/)){let r=t.trim();if(!(!r||/^(alias|builtin|function)\s/i.test(r))&&ur.some(a=>r.endsWith(a)))return r}}async function dr(){let e=process.env.SHELL;if(e)for(let i of["-l","-i"])try{let{stdout:t}=await Be(e,[i,"-c","command -v gh"],{timeout:5e3,maxBuffer:1048576}),r=yr(t.toString());if(r)return r}catch{}return"gh"}async function At(){let e=await dr();try{await Be(e,["--version"])}catch{return{available:!1,reason:"not-installed"}}try{await Be(e,["auth","status"])}catch{return{available:!1,reason:"not-authenticated"}}return{available:!0,executable:e}}var Le=(e,i)=>i==="https"?`https://github.com/${e}.git`:`git@github.com:${e}.git`;var k=require("react/jsx-runtime");function me(e){return{title:"Copy Error",onAction:()=>g.Clipboard.copy(e)}}function Ne({pullRequest:e}){let{repositoryCloneProtocol:i}=(0,g.getPreferenceValues)(),{itemProps:t,handleSubmit:r}=(0,$.useForm)({initialValues:{checkoutTool:"git"},async onSubmit(a){let o=e.repository.name,I=e.repository.nameWithOwner,s=Et.default.join(a.clonePath[0],o),c=(0,Ct.promisify)(Pt.execFile);try{await(0,g.showToast)({title:`Checking out PR #${e.number}`,style:g.Toast.Style.Animated});let y;if(a.checkoutTool==="gh"){let p=await At();if(!p.available){let S=p.reason==="not-installed"?"Install it with `brew install gh` or visit https://cli.github.com, then try again.":"Run `gh auth login` in your terminal to authenticate, then try again.";await(0,$.showFailureToast)(S,{title:p.reason==="not-installed"?"GitHub CLI is not installed":"GitHub CLI is not authenticated",primaryAction:me(S)});return}(0,Ve.existsSync)(s)||(await(0,g.showToast)({title:`Cloning ${I}`,message:`to ${s}`,style:g.Toast.Style.Animated}),await c(p.executable,Rt(I,{targetDir:s}))),await(0,g.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:g.Toast.Style.Animated}),await c(p.executable,["pr","checkout",String(e.number),"--repo",I],{cwd:s}),y=`Checked out PR #${e.number} in ${o}`}else{(0,Ve.existsSync)(s)||(await(0,g.showToast)({title:`Cloning ${I}`,message:`to ${s}`,style:g.Toast.Style.Animated}),await c("git",mt(I,i,{targetDir:s}))),await(0,g.showToast)({title:`Checking out PR #${e.number}`,message:`in ${s}`,style:g.Toast.Style.Animated});let p=Le(I,i);await c("git",["fetch",p,`refs/pull/${e.number}/head`],{cwd:s}),await c("git",["switch","--detach","FETCH_HEAD"],{cwd:s}),y=`Checked out PR #${e.number} (detached HEAD)`}await(0,g.open)(s),await(0,g.popToRoot)(),await(0,g.showHUD)(y)}catch(y){let p=y instanceof Error?y.message:String(y);if(p.includes("Repository not found")){await(0,$.showFailureToast)(y,{title:"Repository not found",message:"You may not have access to this repository. Try using SSH instead of HTTPS.",primaryAction:me(p)});return}if(p.includes("already exists")){await(0,$.showFailureToast)(y,{title:"The repository already exists",message:"Please choose a different directory to clone the repository.",primaryAction:me(p)});return}await(0,$.showFailureToast)(y,{title:"Failed checking out pull request",primaryAction:me(p)})}}});return(0,k.jsxs)(g.Form,{navigationTitle:`Check out PR #${e.number}`,actions:(0,k.jsx)(g.ActionPanel,{children:(0,k.jsx)(g.Action.SubmitForm,{title:"Check out Pull Request",onSubmit:r})}),children:[(0,k.jsx)(g.Form.Description,{title:"Repository",text:`${e.repository.nameWithOwner} - ${e.headRef?.name||e.headRefName}`}),(0,k.jsx)(g.Form.FilePicker,{...t.clonePath,title:"Clone Path",info:"Select the directory where the repository should be cloned. If the repository already exists there, the pull request is checked out in it.",allowMultipleSelection:!1,canChooseDirectories:!0,canChooseFiles:!1,storeValue:!0}),(0,k.jsx)(g.Form.Dropdown,{...t.checkoutTool,title:"Checkout Tool",info:"Git uses your existing git credentials and checks out the pull request on a detached HEAD (run git switch -c <name> to keep work on a branch). The GitHub CLI uses the account gh is signed into and creates a local branch.",storeValue:!0,children:gt.map(a=>(0,k.jsx)(g.Form.Dropdown.Item,{value:a,title:Mt[a]},a))})]})}var v=require("@raycast/api"),Dt=require("@raycast/utils"),Re=require("date-fns");var L=require("react/jsx-runtime");function Fe({pullRequest:e}){let{github:i}=x(),{data:t,isLoading:r,pagination:a}=(0,Dt.useCachedPromise)(I=>async({cursor:s})=>{let y=(await i.pullRequestCommits({nodeId:I.id,numberOfItems:25,before:s})).node,p=y.commits.nodes?.filter(S=>S!=null)??[];return p.sort((S,m)=>{let z=S.commit.authoredDate,_=m.commit.authoredDate;return(0,Re.compareDesc)(new Date(z),new Date(_))}),{data:p,hasMore:y.commits.pageInfo.hasPreviousPage,cursor:y.commits.pageInfo.startCursor??void 0}},[e]),o=[...new Map((t??[]).map(I=>[I.commit.id,I])).values()];return(0,L.jsx)(v.List,{navigationTitle:`#${e.number} Commits`,isLoading:r,pagination:a,children:o.map(I=>{let s=I.commit,c=new Date(s.authoredDate),y=[{date:c,tooltip:(0,Re.format)(c,"EEEE d MMMM yyyy 'at' HH:mm")}];if(s.statusCheckRollup?.state){let S=lt(s.statusCheckRollup.state);S&&y.unshift(S)}let p;if(s.author){let S={source:s.author.avatarUrl,mask:v.Image.Mask.Circle};p=s.author.name?{value:S,tooltip:s.author.name}:S}return(0,L.jsx)(v.List.Item,{title:s.message,subtitle:{value:s.abbreviatedOid,tooltip:s.oid},accessories:y,...p?{icon:p}:{},actions:(0,L.jsxs)(v.ActionPanel,{children:[(0,L.jsx)(v.Action.OpenInBrowser,{title:"Open Commit in Browser",url:s.url}),(0,L.jsx)(v.Action.OpenInBrowser,{title:"Open Commit Tree in Browser",url:s.treeUrl}),(0,L.jsxs)(v.ActionPanel.Section,{children:[(0,L.jsx)(v.Action.CopyToClipboard,{content:s.url,title:"Copy Commit URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,L.jsx)(v.Action.CopyToClipboard,{content:s.oid,title:"Copy Commit Hash",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),(0,L.jsx)(v.Action.CopyToClipboard,{content:s.treeUrl,title:"Copy Commit Tree URL",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,L.jsx)(v.Action.CopyToClipboard,{content:s.message,title:"Copy Commit Message",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}})]})]})},s.id)})})}var xt=require("node:crypto"),U=require("@raycast/api"),Ae=require("@raycast/utils");var h=require("react/jsx-runtime"),ft=100,Sr=4;function je({pullRequest:e}){let{octokit:i}=x(),{data:t,isLoading:r,pagination:a}=(0,Ae.useCachedPromise)((s,c,y)=>async({page:p})=>{let{data:S}=await i.pulls.listFiles({owner:s,repo:c,pull_number:y,per_page:ft,page:p+1});return{data:S,hasMore:S.length===ft}},[e.repository.owner.login,e.repository.name,e.number],{async onError(s){await(0,Ae.showFailureToast)(s,{title:"Failed loading changed files"})}}),o=t??[],I="additions"in e&&"deletions"in e?`+${e.additions} \u2212${e.deletions}`:void 0;return(0,h.jsxs)(U.List,{isLoading:r,isShowingDetail:r||o.length>0,pagination:a,navigationTitle:`#${e.number} Diff`,children:[(0,h.jsx)(U.List.Section,{title:Q(o.length,"file",{withNumber:!0}),subtitle:I,children:o.map(s=>{let c=ct(s.status);return(0,h.jsx)(U.List.Item,{title:s.filename,icon:{value:c.icon,tooltip:c.tooltip},subtitle:s.previous_filename?{value:s.previous_filename,tooltip:`${s.previous_filename} \u2192 ${s.filename}`}:void 0,accessories:[{text:{value:`+${s.additions}`,color:U.Color.Green}},{text:{value:`\u2212${s.deletions}`,color:U.Color.Red}}],detail:(0,h.jsx)(U.List.Item.Detail,{markdown:br(s)}),actions:(0,h.jsxs)(U.ActionPanel,{title:s.filename,children:[(0,h.jsx)(U.Action.OpenInBrowser,{title:"Open File Diff in Browser",url:`${e.permalink}/files#diff-${gr(s.filename)}`}),(0,h.jsx)(U.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`}),(0,h.jsxs)(U.ActionPanel.Section,{children:[(0,h.jsx)(U.Action.CopyToClipboard,{content:s.filename,title:"Copy File Path",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),s.patch?(0,h.jsx)(U.Action.CopyToClipboard,{content:s.patch,title:"Copy Patch",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}):null]})]})},s.sha+s.filename)})}),(0,h.jsx)(U.List.EmptyView,{icon:U.Icon.CodeBlock,title:"No changed files",description:"This pull request does not change any files.",actions:(0,h.jsx)(U.ActionPanel,{children:(0,h.jsx)(U.Action.OpenInBrowser,{title:"Open Diff in Browser",url:`${e.permalink}/files`})})})]})}function br(e){if(!e.patch)return"_No text diff available (binary or too large). Open on GitHub to view._";let{patch:i,remainingLines:t}=yt(e.patch),r=Ir(i),a=`${r}diff
${i}
${r}`;return t===0?a:`${a}

_\u2026 truncated, ${Q(t,"more line",{withNumber:!0})}. Open the file on GitHub for the full diff._`}function Ir(e){let i=0;for(let[t]of e.matchAll(/`+/g))i=Math.max(i,t.length);return"`".repeat(Math.max(Sr,i+1))}function gr(e){return(0,xt.createHash)("sha256").update(e).digest("hex")}var T=require("@raycast/api"),j=require("react/jsx-runtime"),_t=({sortQuery:e,setSortQuery:i,data:t})=>i?(0,j.jsxs)(T.ActionPanel.Submenu,{title:"Sort by",icon:T.Icon.ArrowUp,shortcut:T.Keyboard.Shortcut.Common.Duplicate,children:[t.filter(({value:r})=>!r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,j.jsx)(Ut,{title:r,value:a,sortQuery:e??"",setSortQuery:i},a||"relevance")),t.some(({value:r})=>r.startsWith("sort:reaction"))&&(0,j.jsx)(T.ActionPanel.Section,{title:"Most Reactions",children:t.filter(({value:r})=>r.startsWith("sort:reaction")).map(({title:r,value:a})=>(0,j.jsx)(Ut,{title:r,value:a,sortQuery:e??"",setSortQuery:i},a))})]}):(0,j.jsx)(j.Fragment,{}),Ut=({title:e,value:i,sortQuery:t,setSortQuery:r})=>(0,j.jsx)(T.Action,{title:e,icon:t===i?{source:T.Icon.CheckCircle,tintColor:T.Color.Green}:T.Icon.Circle,onAction:()=>r(i)});var d=require("react/jsx-runtime");function ke({pullRequest:e,viewer:i,mutateList:t,mutateDetail:r,children:a,sortQuery:o,setSortQuery:I}){let{github:s}=x();async function c(){t&&await t(),r&&await r()}async function y(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Reopening pull request #${e.number}`}),await s.reopenPullRequest({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} is now open`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed reopening pull request",message:f(R)})}}async function p(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Marking pull request #${e.number} as ready for review`}),await s.markPullRequestReadyForReview({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} is ready for review`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed marking pull request as ready for review",message:f(R)})}}async function S(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Closing pull request #${e.number}`}),await s.closePullRequest({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} closed`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed closing pull request",message:f(R)})}}async function m(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Merging pull request #${e.number}`}),await s.mergePullRequest({nodeId:e.id,method:R}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} merged`})}catch(w){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed merging pull request",message:f(w)})}}async function z(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Adding pull request #${e.number} to merge queue`}),await s.addPullRequestToMergeQueue({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} added to merge queue`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding pull request to merge queue",message:f(R)})}}async function _(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Removing pull request #${e.number} from merge queue`}),await s.removePullRequestFromMergeQueue({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Pull request #${e.number} removed from merge queue`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed removing pull request from merge queue",message:f(R)})}}async function se(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Enabling auto-merge for pull request #${e.number}`}),await s.enablePullRequestAutoMerge({nodeId:e.id,mergeMethod:R}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Auto-merge enabled for pull request #${e.number}`})}catch(w){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed enabling auto-merge",message:f(w)})}}async function ue(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:`Disabling auto-merge for pull request #${e.number}`}),await s.disablePullRequestAutoMerge({nodeId:e.id}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:`Auto-merge disabled for pull request #${e.number}`})}catch(R){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed disabling auto-merge",message:f(R)})}}async function ee(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Assigning to me"});let w=e.assignees.nodes?.filter(q=>!!q).map(q=>q?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...w,R]}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Assigned to me"})}catch(w){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed assigning to me",message:f(w)})}}async function te(R){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Un-assigning from me"});let w=e.assignees.nodes?.filter(q=>!!q).map(q=>q?.id)??[];await s.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:w?.filter(q=>q!==R)}),await c(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Un-assigned from me"})}catch(w){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed un-assigning from me",message:f(w)})}}let G=!e.closed&&!e.isDraft&&e.mergeable==="MERGEABLE"&&e.mergeStateStatus!=="BLOCKED",K=!e.closed&&!e.merged,Pe=e.author?"isViewer"in e.author?e.author.isViewer:e.author.login===i?.login:!1,Ee=K&&e.isDraft&&Pe,Y=[e.repository.mergeCommitAllowed&&"MERGE",e.repository.squashMergeAllowed&&"SQUASH",e.repository.rebaseMergeAllowed&&"REBASE"].filter(Boolean),ae=K&&e.repository.autoMergeAllowed,pe=G||ae,Ce=O(i),le=e.assignees.nodes?.some(R=>R?.isViewer),{isOpenInBrowser:De}=(0,n.getPreferenceValues)(),ce=(0,d.jsx)(n.Action.OpenInBrowser,{url:e.permalink}),[ye,fe]=De?[ce,a]:[a,ce];return(0,d.jsxs)(n.ActionPanel,{title:`#${e.number} in ${e.repository.nameWithOwner}`,children:[ye,fe,(0,d.jsx)(n.Action.Push,{icon:n.Icon.Document,title:"Add Review",shortcut:{macOS:{modifiers:["cmd","shift"],key:"r"},Windows:{modifiers:["ctrl","shift"],key:"r"}},target:(0,d.jsx)(Oe,{pullRequest:e,mutate:c})}),(0,d.jsx)(n.Action.Push,{icon:{source:"commit.svg",tintColor:n.Color.PrimaryText},title:"See Commits",shortcut:n.Keyboard.Shortcut.Common.Copy,target:(0,d.jsx)(Fe,{pullRequest:e})}),(0,d.jsx)(n.Action.Push,{icon:n.Icon.CodeBlock,title:"View Diff",shortcut:n.Keyboard.Shortcut.Common.RemoveAll,target:(0,d.jsx)(je,{pullRequest:e})}),(0,d.jsx)(n.Action.Push,{icon:n.Icon.Download,title:"Checkout Pull Request",shortcut:n.Keyboard.Shortcut.Common.OpenWith,target:(0,d.jsx)(Ne,{pullRequest:e})}),pe&&(0,d.jsxs)(n.ActionPanel.Section,{children:[e.isMergeQueueEnabled?(0,d.jsx)(d.Fragment,{children:e.isInMergeQueue?(0,d.jsx)(n.Action,{title:"Remove from Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>_()}):G?(0,d.jsx)(n.Action,{title:"Add to Merge Queue",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>z()}):null}):G?(0,d.jsxs)(d.Fragment,{children:[e.repository.mergeCommitAllowed?(0,d.jsx)(n.Action,{title:"Create Merge Commit",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"enter"},Windows:{modifiers:["ctrl","shift"],key:"enter"}},onAction:()=>m("MERGE")}):null,e.repository.squashMergeAllowed?(0,d.jsx)(n.Action,{title:"Squash and Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["ctrl","shift"],key:"enter"},Windows:{modifiers:["ctrl","alt","shift"],key:"enter"}},onAction:()=>m("SQUASH")}):null,e.repository.rebaseMergeAllowed?(0,d.jsx)(n.Action,{title:"Rebase and Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["opt","shift"],key:"enter"},Windows:{modifiers:["alt","shift"],key:"enter"}},onAction:()=>m("REBASE")}):null]}):null,ae&&!e.autoMergeRequest&&Y.length===1&&(0,d.jsx)(n.Action,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},onAction:()=>se(Y[0])}),ae&&!e.autoMergeRequest&&Y.length>1&&(0,d.jsx)(n.ActionPanel.Submenu,{title:"Enable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},children:Y.map(R=>(0,d.jsx)(n.Action,{title:Ie(R),onAction:()=>se(R)},R))}),K&&e.autoMergeRequest&&(0,d.jsx)(n.Action,{title:"Disable Auto-Merge",icon:{source:"pull-request-merged.svg",tintColor:n.Color.PrimaryText},onAction:()=>ue()})]}),(0,d.jsxs)(n.ActionPanel.Section,{children:[(0,d.jsx)(Mr,{pullRequest:e,mutate:c}),i?(0,d.jsx)(n.Action,{title:le?"Unassign from Me":"Assign to Me",icon:Ce.icon,shortcut:{macOS:{modifiers:["cmd","shift"],key:"i"},Windows:{modifiers:["ctrl","shift"],key:"i"}},onAction:()=>le?te(i.id):ee(i.id)}):null,(0,d.jsx)(mr,{pullRequest:e,mutate:c}),(0,d.jsx)(Rr,{pullRequest:e,mutate:c}),(0,d.jsx)(Ar,{pullRequest:e,mutate:c}),(0,d.jsx)(Pr,{pullRequest:e,mutate:c})]}),(0,d.jsxs)(n.ActionPanel.Section,{children:[Ee?(0,d.jsx)(n.Action,{title:"Ready for Review",icon:{source:"pull-request-open.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"d"},Windows:{modifiers:["ctrl","shift"],key:"d"}},onAction:()=>p()}):null,e.closed&&!e.merged?(0,d.jsx)(n.Action,{title:"Reopen Pull Request",icon:{source:"pull-request-open.svg",tintColor:n.Color.PrimaryText},onAction:()=>y()}):null,e.closed?null:(0,d.jsx)(n.Action,{title:"Close Pull Request",style:n.Action.Style.Destructive,icon:n.Icon.XMarkCircle,onAction:()=>S()})]}),(0,d.jsxs)(n.ActionPanel.Section,{children:[(0,d.jsx)(n.Action.CopyToClipboard,{content:e.number,title:"Copy Pull Request Number",shortcut:{macOS:{modifiers:["cmd","shift"],key:"."},Windows:{modifiers:["ctrl","shift"],key:"."}}}),e.headRef?(0,d.jsx)(n.Action.CopyToClipboard,{content:e.headRef.name,title:"Copy Branch Name",shortcut:{macOS:{modifiers:["ctrl","shift"],key:"."},Windows:{modifiers:["alt","shift"],key:"."}}}):null,(0,d.jsx)(n.Action.CopyToClipboard,{content:e.permalink,title:"Copy Pull Request URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:","},Windows:{modifiers:["ctrl","shift"],key:","}}}),(0,d.jsx)(n.Action.CopyToClipboard,{content:e.title,title:"Copy Pull Request Title",shortcut:{macOS:{modifiers:["ctrl","shift"],key:","},Windows:{modifiers:["alt","shift"],key:","}}}),(0,d.jsx)(n.Action.CopyToClipboard,{content:`[${e.title}](${e.permalink})`,title:"Copy Markdown URL",shortcut:{macOS:{modifiers:["cmd","shift"],key:";"},Windows:{modifiers:["ctrl","shift"],key:";"}}})]}),(0,d.jsxs)(n.ActionPanel.Section,{children:[(0,d.jsx)(_t,{data:dt,sortQuery:o,setSortQuery:I}),(0,d.jsx)(n.Action,{icon:n.Icon.ArrowClockwise,title:"Refresh",onAction:c,shortcut:n.Keyboard.Shortcut.Common.Refresh})]})]})}function Mr({pullRequest:e,mutate:i}){let{github:t}=x(),[r,a]=(0,Z.useState)(!1),[o,I]=(0,Z.useState)(""),{data:s,isLoading:c}=(0,J.useCachedPromise)(async(p,S)=>t.repositoryCollaboratorsForPullRequests({owner:p.repository.owner.login,name:p.repository.name,pullRequestNumber:p.number,searchQuery:S}),[e,o],{execute:r});async function y({id:p,text:S}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Requesting review",message:S}),await t.requestReview({pullRequestId:e.id,collaboratorId:p}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Requested review",message:S})}catch(m){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed requesting review",message:f(m)})}}return(0,d.jsx)(n.ActionPanel.Submenu,{title:"Request Review",icon:n.Icon.AddPerson,shortcut:{macOS:{modifiers:["ctrl","shift"],key:"r"},Windows:{modifiers:["alt","shift"],key:"r"}},onOpen:()=>a(!0),onSearchTextChange:I,isLoading:c,children:s?.repository?.collaborators?.nodes?.filter(p=>!p?.isViewer).map(p=>{if(!p)return null;let S=O(p);return(0,d.jsx)(n.Action,{title:S.text,icon:S.icon,onAction:()=>y({id:p.id,text:S.text})},p.id)})})}function mr({pullRequest:e,mutate:i}){let{github:t}=x(),[r,a]=(0,Z.useState)(!1),{data:o,isLoading:I}=(0,J.useCachedPromise)(async c=>t.repositoryCollaboratorsForPullRequests({owner:c.repository.owner.login,name:c.repository.name,pullRequestNumber:c.number}),[e],{execute:r});async function s({id:c,text:y}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Adding assignee",message:y});let p=o?.repository?.pullRequest?.assignees.nodes?.filter(S=>!!S).map(S=>S?.id)??[];await t.changePullRequestAssignees({pullRequestId:e.id,assigneeIds:[...p,c]}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Added assignee",message:y})}catch(p){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding assignee",message:f(p)})}}return(0,d.jsx)(n.ActionPanel.Submenu,{title:"Add Assignee",icon:n.Icon.AddPerson,shortcut:{macOS:{modifiers:["cmd","shift"],key:"a"},Windows:{modifiers:["ctrl","shift"],key:"a"}},onOpen:()=>a(!0),children:I?(0,d.jsx)(n.Action,{title:"Loading\u2026"}):o?.repository?.collaborators?.nodes?.map(c=>{if(!c)return null;let y=O(c);return(0,d.jsx)(n.Action,{title:y.text,icon:y.icon,onAction:()=>s({id:c.id,text:y.text})},c.id)})})}function Rr({pullRequest:e,mutate:i}){let{github:t}=x(),[r,a]=(0,Z.useState)(!1),{data:o,isLoading:I}=(0,J.useCachedPromise)(async c=>t.repositoryProjectsForPullRequests({owner:c.repository.owner.login,name:c.repository.name,pullRequestNumber:c.number}),[e],{execute:r});async function s({id:c,text:y}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Adding to project",message:y}),await t.addPullRequestToProject({pullRequestId:e.id,projectId:c}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Added to project",message:y})}catch(p){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed adding to project",message:f(p)})}}return(0,d.jsx)(n.ActionPanel.Submenu,{title:"Add to Project",icon:{source:"project.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"p"},Windows:{modifiers:["ctrl","shift"],key:"p"}},onOpen:()=>a(!0),children:I?(0,d.jsx)(n.Action,{title:"Loading\u2026"}):o?.repository?.projectsV2.nodes?.map(c=>c?(0,d.jsx)(n.Action,{title:c.title,onAction:()=>s({id:c.id,text:c.title})},c.id):null)})}function Ar({pullRequest:e,mutate:i}){let{github:t}=x(),[r,a]=(0,Z.useState)(!1),{data:o,isLoading:I}=(0,J.useCachedPromise)(async y=>t.milestonesForRepository({owner:y.repository.owner.login,name:y.repository.name}),[e],{execute:r});async function s(){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Removing milestone"}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:null}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Removed milestone"})}catch(y){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed removing milestone",message:f(y)})}}async function c({id:y,text:p}){try{await(0,n.showToast)({style:n.Toast.Style.Animated,title:"Setting milestone",message:p}),await t.changePullRequestMilestone({pullRequestId:e.id,milestoneId:y}),await i(),await(0,n.showToast)({style:n.Toast.Style.Success,title:"Milestone set",message:p})}catch(S){await(0,n.showToast)({style:n.Toast.Style.Failure,title:"Failed setting milestone",message:f(S)})}}return(0,d.jsx)(n.ActionPanel.Submenu,{title:"Set Milestone",icon:{source:"milestone.svg",tintColor:n.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd","shift"],key:"m"},Windows:{modifiers:["ctrl","shift"],key:"m"}},onOpen:()=>a(!0),children:I?(0,d.jsx)(n.Action,{title:"Loading\u2026"}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n.Action,{title:"No Milestone",onAction:()=>s()}),o?.repository?.milestones?.nodes?.map(y=>y?(0,d.jsx)(n.Action,{title:y.title,onAction:()=>c({id:y.id,text:y.title}),autoFocus:e.milestone?.id===y.id},y.id):null)]})})}function Pr({pullRequest:e}){let{github:i}=x(),{data:t,isLoading:r}=(0,J.useCachedPromise)(async a=>{let s=(await i.commentsForPullRequest({owner:a.repository.owner.login,name:a.repository.name,number:a.number}))?.repository?.pullRequest?.comments.nodes?.filter(p=>p?.author?.login==="vercel");return s?.length?s.pop()?.body?.match(/\[Visit Preview\]\([^)]+\)/)?.[0]?.replace("[Visit Preview](","").replace(")","")??void 0:void 0},[e]);return(0,d.jsx)(d.Fragment,{children:r?(0,d.jsx)(n.Action,{title:"Loading\u2026"}):t&&(0,d.jsx)(n.Action.OpenInBrowser,{title:"Open Vercel Preview",shortcut:{macOS:{modifiers:["cmd","shift"],key:"v"},Windows:{modifiers:["ctrl","shift"],key:"v"}},url:t,icon:{source:"vercel.svg",tintColor:n.Color.PrimaryText}})})}var E=require("react/jsx-runtime");function ze({initialPullRequest:e,mutateList:i}){let{github:t}=x(),r=ge(),{data:a,isLoading:o,mutate:I}=(0,vt.useCachedPromise)(async m=>(await t.pullRequestDetails({nodeId:m})).node,[e.id],{initialData:e}),s=`# ${a.title}`;a?.body&&(s+=`

${a.body}`);let c=we(a),y=be(a.commits.nodes?.[0]?.commit.statusCheckRollup?.state),p=ut(a),S=pt(a);return(0,E.jsx)(P.Detail,{isLoading:o,markdown:s,navigationTitle:`#${a.number}`,metadata:(0,E.jsxs)(P.Detail.Metadata,{children:[(0,E.jsx)(P.Detail.Metadata.Label,{title:"Repository",text:a.repository.nameWithOwner}),(0,E.jsxs)(P.Detail.Metadata.TagList,{title:"Status",children:[(0,E.jsx)(P.Detail.Metadata.TagList.Item,{...c}),a.autoMergeRequest&&(0,E.jsx)(P.Detail.Metadata.TagList.Item,{text:"Auto-merge",color:P.Color.Yellow})]}),y?(0,E.jsx)(P.Detail.Metadata.Label,{title:"Checks",text:y.text,icon:P.Icon[y.icon]}):null,(0,E.jsx)(P.Detail.Metadata.Label,{title:"From",text:a.headRef?.name??a.headRefName}),a.baseRef?(0,E.jsx)(P.Detail.Metadata.Label,{title:"Into",text:a.baseRef?.name??a.baseRefName}):null,a.additions&&a.deletions?(0,E.jsx)(P.Detail.Metadata.Label,{title:"Code Changes",text:`+${a.additions}  -${a.deletions}`}):null,a.createdAt?(0,E.jsx)(P.Detail.Metadata.Label,{title:"Created",text:(0,ht.format)(new Date(a.createdAt),"dd MMM")}):null,(0,E.jsx)(P.Detail.Metadata.Label,{title:"Author",...p}),S.length>0?(0,E.jsx)(P.Detail.Metadata.TagList,{title:Q(S.length,"Reviewer"),children:S.map(m=>m?(0,E.jsx)(P.Detail.Metadata.TagList.Item,{...m},m.id):null)}):null,a.assignees&&a.assignees.totalCount>0?(0,E.jsx)(P.Detail.Metadata.TagList,{title:Q(a.assignees.totalCount,"Assignee"),children:a.assignees.nodes?.map(m=>{if(!m)return null;let z=O(m);return(0,E.jsx)(P.Detail.Metadata.TagList.Item,{...z},m.id)})}):null,a.labels&&a.labels.totalCount>0?(0,E.jsx)(P.Detail.Metadata.TagList,{title:Q(a.labels.totalCount,"Label"),children:a.labels.nodes?.map(m=>m?(0,E.jsx)(P.Detail.Metadata.TagList.Item,{text:m.name,color:m.color},m.id):null)}):null,a.projectsV2&&a.projectsV2.totalCount>0?(0,E.jsx)(P.Detail.Metadata.TagList,{title:Q(a.projectsV2.totalCount,"Project"),children:a.projectsV2.nodes?.map(m=>m?(0,E.jsx)(P.Detail.Metadata.TagList.Item,{text:m.title},m.id):null)}):null,a.milestone?(0,E.jsx)(P.Detail.Metadata.Label,{title:"Milestone",text:a.milestone.title}):null]}),actions:(0,E.jsx)(ke,{pullRequest:a,viewer:r,mutateList:i,mutateDetail:I})})}var Tt=require("@raycast/utils");var wt=(0,Tt.withAccessToken)(ot);var Ot=require("@raycast/utils");function Bt(){let{github:e}=x(),r=["user:@me",...ge()?.organizations?.nodes?.flatMap(a=>a?.login?[`org:${a.login}`]:[])??[]].join(" ");return(0,Ot.useCachedPromise)(async a=>{let I=(await Promise.allSettled(a.split(" ").map(s=>e.searchRepositories({query:`${s} archived:false sort:updated-desc`,numberOfItems:100})))).flatMap(s=>s.status==="fulfilled"?s.value.search.nodes:[]);return[...new Map(I.map(s=>[s.id,s])).values()].sort((s,c)=>new Date(c.updatedAt).getTime()-new Date(s.updatedAt).getTime())},[r])}var M=require("react/jsx-runtime"),Ge=e=>e?e.reduce((i,t)=>(t?.id&&t?.name&&i.push({id:t.id,name:t.name}),i),[]):[],qt=(e,i,t)=>{if(!t||e.some(o=>o.name===t))return e;let a=i.find(o=>o.name===t);return a?[...e,a]:[...e,{id:`virtual-${t}`,name:t}]};function Lt({draftValues:e}){let{push:i}=(0,b.useNavigation)(),{data:t}=Bt(),{github:r}=x(),[a,o]=(0,W.useState)(""),[I,s]=(0,W.useState)(""),{handleSubmit:c,itemProps:y,values:p,setValue:S,reset:m,focus:z}=(0,V.useForm)({async onSubmit(l){let D=await(0,b.showToast)({style:b.Toast.Style.Animated,title:"Creating pull request"});try{let X=(await r.createPullRequest({repositoryId:l.repository,from:l.from,into:l.into,title:l.title,body:l.description,isDraft:l.draft}))?.createPullRequest?.pullRequest?.id;if(X){let Vt=await r.initPullRequest({pullRequestId:X,reviewersIds:l.reviewers,assigneeIds:l.assignees,labelsIds:l.labels,milestoneId:l.milestone||null});await Promise.all(l.projects.map(Ue=>r.addPullRequestToProject({pullRequestId:X,projectId:Ue})));let xe=Vt?.updatePullRequest?.pullRequest;if(D.style=b.Toast.Style.Success,D.title="Created pull request",l.autoMerge)try{await r.enablePullRequestAutoMerge({nodeId:X,mergeMethod:l.autoMergeMethod||ee[0]})}catch(Ue){D.style=b.Toast.Style.Success,D.title="Created pull request, but auto-merge failed",D.message=f(Ue)}xe&&(D.primaryAction={title:"Open Pull Request",shortcut:b.Keyboard.Shortcut.Common.OpenWith,onAction:()=>i((0,M.jsx)(ze,{initialPullRequest:xe}))},D.secondaryAction={title:"Copy URL",shortcut:b.Keyboard.Shortcut.Common.Copy,onAction:()=>b.Clipboard.copy(xe.permalink)})}m({title:"",from:"",into:"",draft:!1,autoMerge:!1,autoMergeMethod:"",description:"",reviewers:[],assignees:[],labels:[],projects:[],milestone:""}),z("repository")}catch(H){D.style=b.Toast.Style.Failure,D.title="Failed creating pull request",D.message=f(H)}},initialValues:{repository:e?.repository??"",from:e?.from??"",into:e?.into??"",draft:e?.draft??!1,autoMerge:e?.autoMerge??!1,autoMergeMethod:e?.autoMergeMethod??"",title:e?.title??"",description:e?.description??"",reviewers:e?.reviewers??[],assignees:e?.assignees??[],labels:e?.labels??[],projects:e?.projects??[],milestone:e?.milestone??""},validation:{repository:V.FormValidation.Required,from:V.FormValidation.Required,into:V.FormValidation.Required,title:V.FormValidation.Required}}),{data:_,isLoading:se}=(0,V.useCachedPromise)(l=>{let D=t?.find(H=>H.id===l);return D?r.dataForRepository({owner:D.owner.login,name:D.name}):Promise.resolve(null)},[p.repository],{execute:!!p.repository}),ue=_?.repository?.autoMergeAllowed??!1,ee=[_?.repository?.mergeCommitAllowed&&"MERGE",_?.repository?.squashMergeAllowed&&"SQUASH",_?.repository?.rebaseMergeAllowed&&"REBASE"].filter(Boolean),te=_?.repository?.defaultBranchRef,G=te?.name??"",K=_?.repository?.collaborators?.nodes,Pe=K?.filter(l=>!l?.isViewer),Ee=_?.repository?.labels?.nodes,Y=_?.repository?.projectsV2?.nodes,ae=_?.repository?.milestones?.nodes,pe=(l,D)=>{let H=t?.find(X=>X.id===l);return H?r.searchRepositoryBranches({owner:H.owner.login,name:H.name,query:D.trim()}):Promise.resolve(null)},{data:Ce,isLoading:le}=(0,V.useCachedPromise)(pe,[p.repository,a],{execute:!!p.repository&&a.trim().length>0}),{data:De,isLoading:ce}=(0,V.useCachedPromise)(pe,[p.repository,I],{execute:!!p.repository&&I.trim().length>0}),ye=Ge(_?.repository?.refs?.nodes),fe=Ge(Ce?.repository?.refs?.nodes??_?.repository?.refs?.nodes),R=qt(fe,ye,p.from),w=Ge(De?.repository?.refs?.nodes??_?.repository?.refs?.nodes),q=qt(w.filter(l=>l.name!==p.from),ye,p.into);return(0,W.useEffect)(()=>{let l=_?.repository?.pullRequestTemplates?.[0];l&&l.body&&!p.description&&S("description",l.body),te&&S("into",te.name)},[_]),(0,W.useEffect)(()=>{p.from&&p.into&&p.from===p.into&&(G&&G!==p.from?S("into",G):S("into",""))},[p.from,p.into,G]),(0,W.useEffect)(()=>{S("from",""),S("into",""),S("description",""),S("reviewers",[]),S("assignees",[]),S("labels",[]),S("projects",[]),S("milestone","")},[p.repository]),(0,M.jsxs)(b.Form,{actions:(0,M.jsx)(b.ActionPanel,{children:(0,M.jsx)(b.Action.SubmitForm,{onSubmit:c,title:"Create Pull Request"})}),enableDrafts:!0,isLoading:se,children:[(0,M.jsx)(b.Form.Dropdown,{...y.repository,title:"Repository",storeValue:!0,children:t?.map(l=>(0,M.jsx)(b.Form.Dropdown.Item,{title:l.nameWithOwner,value:l.id,icon:{source:l.owner.avatarUrl,mask:b.Image.Mask.Circle}},l.id))}),(0,M.jsx)(b.Form.Dropdown,{...y.from,title:"From",isLoading:le,throttle:!0,onSearchTextChange:o,children:R?R.map(l=>l?(0,M.jsx)(b.Form.Dropdown.Item,{title:l.name,value:l.name},l?.id):null):null}),(0,M.jsx)(b.Form.Dropdown,{...y.into,title:"Into",storeValue:!0,isLoading:ce,throttle:!0,onSearchTextChange:s,children:q?q.map(l=>l?(0,M.jsx)(b.Form.Dropdown.Item,{title:l.name,value:l.name},l?.id):null):null}),(0,M.jsx)(b.Form.Checkbox,{...y.draft,label:"As draft"}),ue&&(0,M.jsx)(b.Form.Checkbox,{...y.autoMerge,label:"Enable auto-merge"}),ue&&p.autoMerge&&ee.length>1&&(0,M.jsx)(b.Form.Dropdown,{...y.autoMergeMethod,title:"Auto-merge Method",children:ee.map(l=>(0,M.jsx)(b.Form.Dropdown.Item,{title:Ie(l),value:l},l))}),(0,M.jsx)(b.Form.Separator,{}),(0,M.jsx)(b.Form.TextField,{...y.title,title:"Title",placeholder:"Pull request title"}),(0,M.jsx)(b.Form.TextArea,{...y.description,placeholder:"Pull request description (e.g **bold**)",title:"Description",enableMarkdown:!0}),(0,M.jsx)(b.Form.TagPicker,{...y.reviewers,title:"Reviewers",children:Pe?.map(l=>{if(!l)return null;let D=O(l);return(0,M.jsx)(b.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:l.id},l.id)})}),(0,M.jsx)(b.Form.TagPicker,{...y.assignees,title:"Assignees",children:K?.map(l=>{if(!l)return null;let D=O(l);return(0,M.jsx)(b.Form.TagPicker.Item,{icon:D.icon,title:D.text,value:l.id},l.id)})}),(0,M.jsx)(b.Form.TagPicker,{...y.labels,title:"Labels",children:Ee?.map(l=>l?(0,M.jsx)(b.Form.TagPicker.Item,{title:l.name,value:l.id,icon:{source:b.Icon.Dot,tintColor:l.color}},l.id):null)}),(0,M.jsx)(b.Form.TagPicker,{...y.projects,title:"Projects",children:Y?.map(l=>l?(0,M.jsx)(b.Form.TagPicker.Item,{title:l.title,value:l.id},l.id):null)}),(0,M.jsxs)(b.Form.Dropdown,{...y.milestone,title:"Milestone",children:[(0,M.jsx)(b.Form.Dropdown.Item,{value:"",title:"None"}),ae?.map(l=>l?(0,M.jsx)(b.Form.Dropdown.Item,{title:l.title,value:l.id},l.id):null)]})]})}var Er=wt(Lt);0&&(module.exports={PullRequestForm});
