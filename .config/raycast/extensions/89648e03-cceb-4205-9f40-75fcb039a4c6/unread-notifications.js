"use strict";var te=Object.create;var A=Object.defineProperty;var ae=Object.getOwnPropertyDescriptor;var re=Object.getOwnPropertyNames;var ne=Object.getPrototypeOf,oe=Object.prototype.hasOwnProperty;var ie=(t,o)=>{for(var e in o)A(t,e,{get:o[e],enumerable:!0})},x=(t,o,e,a)=>{if(o&&typeof o=="object"||typeof o=="function")for(let r of re(o))!oe.call(t,r)&&r!==e&&A(t,r,{get:()=>o[r],enumerable:!(a=ae(o,r))||a.enumerable});return t};var ue=(t,o,e)=>(e=t!=null?te(ne(t)):{},x(o||!t||!t.__esModule?A(e,"default",{value:t,enumerable:!0}):e,t)),se=t=>x(A({},"__esModule",{value:!0}),t);var ft={};ie(ft,{default:()=>xt});module.exports=se(ft);var u=require("@raycast/api"),Y=require("@raycast/utils"),Z=require("react");var O=require("@octokit/rest"),V=require("@raycast/api"),q=require("@raycast/utils"),N=require("graphql-request");var i=ue(require("graphql-tag")),g=i.default`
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
`,pe=i.default`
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
  ${g}
`,d=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,m=i.default`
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
  ${d}
`,P=i.default`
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
  ${m}
  ${g}
  ${d}
`,le=i.default`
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
  ${m}
  ${g}
  ${d}
`,f=i.default`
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
`,_=i.default`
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
`,v=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,ye=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,T=i.default`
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
  ${m}
  ${ye}
`,h=i.default`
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
  ${g}
  ${m}
  ${d}
`,ce=i.default`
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
  ${g}
  ${m}
  ${d}
`,Se=i.default`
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
`,B=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,E=i.default`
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
`,de=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Ie=i.default`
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
`,be=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Me=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,ge=i.default`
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
  ${pe}
`,me=i.default`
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
`,Re=i.default`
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
  ${d}
`,Ae=i.default`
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
`,Pe=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${le}
`,Ee=i.default`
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
  ${P}
`,Ce=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${P}
`,De=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,Ue=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,xe=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,fe=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,_e=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,ve=i.default`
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
  ${P}
`,Te=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${f}
`,he=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${_}
`,Be=i.default`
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
  ${f}
  ${_}
`,we=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${v}
`,Oe=i.default`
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
  ${v}
`,Ve=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,qe=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${T}
`,Ne=i.default`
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
  ${h}
`,Le=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${ce}
`,je=i.default`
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
  ${d}
`,Fe=i.default`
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
`,ke=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Se}
`,ze=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ge=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,He=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Qe=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,$e=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,We=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ke=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Ye=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Ze=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Xe=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Je=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,et=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,tt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,at=i.default`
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
`,rt=i.default`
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
  ${h}
`,nt=i.default`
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
  ${E}
`,ot=i.default`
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
  ${E}
`,it=i.default`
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
`,ut=i.default`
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
`,st=i.default`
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
  ${B}
  ${d}
`,pt=i.default`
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
  ${B}
`,lt=i.default`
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
  ${P}
`,yt=i.default`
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
  ${de}
`,ct=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,St=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,dt=i.default`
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
  ${E}
`,It=i.default`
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
  ${d}
  ${T}
`,bt=i.default`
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
  ${d}
`,Mt=i.default`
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
`,gt=(t,o,e,a)=>t();function w(t,o=gt){return{createLinkedBranch(e,a,r){return o(n=>t.request({document:Ie,variables:e,requestHeaders:{...a,...n},signal:r}),"createLinkedBranch","mutation",e)},createRef(e,a,r){return o(n=>t.request({document:be,variables:e,requestHeaders:{...a,...n},signal:r}),"createRef","mutation",e)},deleteLinkedBranch(e,a,r){return o(n=>t.request({document:Me,variables:e,requestHeaders:{...a,...n},signal:r}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,a,r){return o(n=>t.request({document:ge,variables:e,requestHeaders:{...a,...n},signal:r}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,a,r){return o(n=>t.request({document:me,variables:e,requestHeaders:{...a,...n},signal:r}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,a,r){return o(n=>t.request({document:Re,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,a,r){return o(n=>t.request({document:Ae,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForIssues","query",e)},issueDetails(e,a,r){return o(n=>t.request({document:Pe,variables:e,requestHeaders:{...a,...n},signal:r}),"issueDetails","query",e)},searchIssues(e,a,r){return o(n=>t.request({document:Ee,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssues","query",e)},issueByNumber(e,a,r){return o(n=>t.request({document:Ce,variables:e,requestHeaders:{...a,...n},signal:r}),"issueByNumber","query",e)},closeIssue(e,a,r){return o(n=>t.request({document:De,variables:e,requestHeaders:{...a,...n},signal:r}),"closeIssue","mutation",e)},reopenIssue(e,a,r){return o(n=>t.request({document:Ue,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenIssue","mutation",e)},changeIssueAssignees(e,a,r){return o(n=>t.request({document:xe,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,a,r){return o(n=>t.request({document:fe,variables:e,requestHeaders:{...a,...n},signal:r}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,a,r){return o(n=>t.request({document:_e,variables:e,requestHeaders:{...a,...n},signal:r}),"addIssueToProject","mutation",e)},createIssue(e,a,r){return o(n=>t.request({document:ve,variables:e,requestHeaders:{...a,...n},signal:r}),"createIssue","mutation",e)},searchIssueMentions(e,a,r){return o(n=>t.request({document:Te,variables:e,requestHeaders:{...a,...n},signal:r}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,a,r){return o(n=>t.request({document:he,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,a,r){return o(n=>t.request({document:Be,variables:e,requestHeaders:{...a,...n},signal:r}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,a,r){return o(n=>t.request({document:we,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,a,r){return o(n=>t.request({document:Oe,variables:e,requestHeaders:{...a,...n},signal:r}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,a,r){return o(n=>t.request({document:Ve,variables:e,requestHeaders:{...a,...n},signal:r}),"changeProjectStatus","mutation",e)},projectDetails(e,a,r){return o(n=>t.request({document:qe,variables:e,requestHeaders:{...a,...n},signal:r}),"projectDetails","query",e)},searchPullRequests(e,a,r){return o(n=>t.request({document:Ne,variables:e,requestHeaders:{...a,...n},signal:r}),"searchPullRequests","query",e)},pullRequestDetails(e,a,r){return o(n=>t.request({document:Le,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,a,r){return o(n=>t.request({document:je,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,a,r){return o(n=>t.request({document:Fe,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,a,r){return o(n=>t.request({document:ke,variables:e,requestHeaders:{...a,...n},signal:r}),"pullRequestCommits","query",e)},closePullRequest(e,a,r){return o(n=>t.request({document:ze,variables:e,requestHeaders:{...a,...n},signal:r}),"closePullRequest","mutation",e)},reopenPullRequest(e,a,r){return o(n=>t.request({document:Ge,variables:e,requestHeaders:{...a,...n},signal:r}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,a,r){return o(n=>t.request({document:He,variables:e,requestHeaders:{...a,...n},signal:r}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,a,r){return o(n=>t.request({document:Qe,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,a,r){return o(n=>t.request({document:$e,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,a,r){return o(n=>t.request({document:We,variables:e,requestHeaders:{...a,...n},signal:r}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,a,r){return o(n=>t.request({document:Ke,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToProject","mutation",e)},requestReview(e,a,r){return o(n=>t.request({document:Ye,variables:e,requestHeaders:{...a,...n},signal:r}),"requestReview","mutation",e)},mergePullRequest(e,a,r){return o(n=>t.request({document:Ze,variables:e,requestHeaders:{...a,...n},signal:r}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,a,r){return o(n=>t.request({document:Xe,variables:e,requestHeaders:{...a,...n},signal:r}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,a,r){return o(n=>t.request({document:Je,variables:e,requestHeaders:{...a,...n},signal:r}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:et,variables:e,requestHeaders:{...a,...n},signal:r}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,a,r){return o(n=>t.request({document:tt,variables:e,requestHeaders:{...a,...n},signal:r}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,a,r){return o(n=>t.request({document:at,variables:e,requestHeaders:{...a,...n},signal:r}),"createPullRequest","mutation",e)},initPullRequest(e,a,r){return o(n=>t.request({document:rt,variables:e,requestHeaders:{...a,...n},signal:r}),"initPullRequest","mutation",e)},searchRepositories(e,a,r){return o(n=>t.request({document:nt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositories","query",e)},myLatestRepositories(e,a,r){return o(n=>t.request({document:ot,variables:e,requestHeaders:{...a,...n},signal:r}),"myLatestRepositories","query",e)},milestonesForRepository(e,a,r){return o(n=>t.request({document:it,variables:e,requestHeaders:{...a,...n},signal:r}),"milestonesForRepository","query",e)},commentsForPullRequest(e,a,r){return o(n=>t.request({document:ut,variables:e,requestHeaders:{...a,...n},signal:r}),"commentsForPullRequest","query",e)},dataForRepository(e,a,r){return o(n=>t.request({document:st,variables:e,requestHeaders:{...a,...n},signal:r}),"dataForRepository","query",e)},searchRepositoryBranches(e,a,r){return o(n=>t.request({document:pt,variables:e,requestHeaders:{...a,...n},signal:r}),"searchRepositoryBranches","query",e)},repositoryIssues(e,a,r){return o(n=>t.request({document:lt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryIssues","query",e)},repositoryReleases(e,a,r){return o(n=>t.request({document:yt,variables:e,requestHeaders:{...a,...n},signal:r}),"repositoryReleases","query",e)},addStar(e,a,r){return o(n=>t.request({document:ct,variables:e,requestHeaders:{...a,...n},signal:r}),"addStar","mutation",e)},removeStar(e,a,r){return o(n=>t.request({document:St,variables:e,requestHeaders:{...a,...n},signal:r}),"removeStar","mutation",e)},myStarredRepositories(e,a,r){return o(n=>t.request({document:dt,variables:e,requestHeaders:{...a,...n},signal:r}),"myStarredRepositories","query",e)},getViewer(e,a,r){return o(n=>t.request({document:It,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewer","query",e)},getViewerStats(e,a,r){return o(n=>t.request({document:bt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStats","query",e)},getViewerStatsDetails(e,a,r){return o(n=>t.request({document:Mt,variables:e,requestHeaders:{...a,...n},signal:r}),"getViewerStatsDetails","query",e)}}}var C=null,D=null,L=null,mt=(0,V.getPreferenceValues)();function Rt({token:t,type:o}){let e=o==="personal"?`token ${t}`:`bearer ${t}`;L=t,C=w(new N.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),D=new O.Octokit({auth:t})}var j=q.OAuthService.github({personalAccessToken:mt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Rt});function I(){if(!C||!D)throw new Error("GitHub clients not initialized");return{github:C,octokit:D,token:L}}var p=require("@raycast/api"),F=require("date-fns");function At(t,o){return`notification_referrer_id=${Buffer.from(`018:NotificationThread${t}:${o}`).toString("base64")}`}function R(t,o,e,a=""){let r=t.replace("api.github.com/repos","github.com");if(r.indexOf("/pulls/")!==-1&&(r=r.replace("/pulls/","/pull/")),r.indexOf("/releases/")!==-1&&(r=r.replace("/repos",""),r=r.substring(0,r.lastIndexOf("/"))),e){let n=At(o,e);return`${r}?${n}${a}`}return r}var Pt=t=>t?/comments\/(?<id>\d+)/g.exec(t)?.groups?.id:void 0;async function k(t,o){if(t.subject.url){let e=Pt(t.subject.latest_comment_url);return R(t.subject.url,t.id,o,e?"#issuecomment-"+e:void 0)}else{if(t.subject.type==="CheckSuite")return R(`${t.repository.html_url}/actions`,t.id,o);if(t.subject.type==="Discussion"){let e=null;try{e=await Dt(t)}catch(a){console.error("Failed to get discussion number",a)}return R(`${t.repository.html_url}/discussions/${e??""}`,t.id,o)}else{if(t.subject.type==="RepositoryInvitation")return`${t.repository.html_url}/invitations`;if(t.subject.type==="RepositoryVulnerabilityAlert")return R(`${t.repository.html_url}/security/dependabot`,t.id,o)}}return R(t.repository.html_url,t.id,o)}async function z(t){try{if(t.subject.type==="PullRequest"){let{octokit:e}=I(),a=await e.pulls.get({owner:t.repository.owner.login,repo:t.repository.name,pull_number:parseInt(t.subject.url.split("/").at(-1))});return a.data.merged?{value:{source:"pull-request-merged.svg",tintColor:p.Color.Purple},tooltip:"Merged"}:a.data.state==="closed"?{value:{source:"pull-request-closed.svg",tintColor:p.Color.Red},tooltip:"Closed"}:a.data.draft?{value:{source:"pull-request-draft.svg",tintColor:p.Color.SecondaryText},tooltip:"Draft"}:{value:{source:"pull-request-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}if(t.subject.type==="Issue"){let{octokit:e}=I(),a=await e.rest.issues.get({owner:t.repository.owner.login,repo:t.repository.name,issue_number:parseInt(t.subject.url.split("/").at(-1))});return a.data.state==="closed"?a.data.state_reason==="completed"?{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed as completed"}:a.data.state_reason==="not_planned"?{value:{source:"skip.svg",tintColor:p.Color.SecondaryText},tooltip:"Closed as not planned"}:{value:{source:"issue-closed.svg",tintColor:p.Color.Purple},tooltip:"Closed"}:{value:{source:"issue-open.svg",tintColor:p.Color.Green},tooltip:"Open"}}let o;switch(t.subject.type){case"Commit":o={value:{source:"commit.svg"},tooltip:"Commit"};break;case"Release":o={value:{source:"tag.svg",tintColor:p.Color.Blue},tooltip:"Release"};break;case"CheckSuite":o={value:t.subject.title.match(/(succeeded)/i)?{source:p.Icon.CheckCircle,tintColor:p.Color.Green}:t.subject.title.match(/(failed)/i)?{source:p.Icon.XMarkCircle,tintColor:p.Color.Red}:t.subject.title.match(/(skipped|cancelled)/i)?{source:"skip.svg",tintColor:p.Color.SecondaryText}:{source:p.Icon.QuestionMarkCircle,tintColor:p.Color.SecondaryText},tooltip:"Workflow Run"};break;case"Discussion":o={value:{source:"comment-discussion.svg"},tooltip:"Comment"};break;case"RepositoryInvitation":o={value:{source:"mail.svg"},tooltip:"Repository Invitation"};break;case"RepositoryVulnerabilityAlert":o={value:{source:"alert.svg"},tooltip:"Repository} Vulnerability Alert"};break;default:o={value:{source:p.Icon.Circle},tooltip:"Unknown"};break}return o.tooltip=`Subject type: ${o.tooltip}`,o}catch{return{value:{source:p.Icon.Warning,tintColor:p.Color.Red},tooltip:"Could not load icon"}}}function G(t){let o=Et(t),e=Ct(t);return e?`${e} \uFF65 ${t.repository.full_name} \uFF65 ${o}`:`${t.repository.full_name} \uFF65 ${o}`}function Et(t){switch(t.reason){case"assign":return"Assigned";case"author":return"Author";case"comment":return"Commented";case"ci_activity":return"CI Activity";case"invitation":return"Invited";case"manual":return"Subscribed";case"mention":return"Mentioned";case"review_requested":return"Review Requested";case"security_alert":return"Security Alert";case"state_change":return"Changed";case"subscribed":return"Watching";case"team_mention":return"Team Mentioned";default:return""}}function Ct(t){if(t.subject.type!=="Issue"&&t.subject.type!=="PullRequest")return;let o=t.subject.url?.split("/").at(-1);return o?`#${o}`:void 0}function H(t){return`Updated: ${(0,F.format)(t,"EEEE d MMMM yyyy 'at' HH:mm")}`}function U(t=!1){return{source:t?"github-unread.svg":"github.svg",tintColor:p.Color.PrimaryText}}async function Dt(t){let{github:o}=I(),e=t.repository.full_name,a=t.updated_at.split("T")[0],r=t.subject.title;return(await o.getGitHubDiscussionNumber({filter:`repo:${e} updated:>=${a} in:title ${r}`}))?.search?.nodes?.[0]?.number??null}var Q=require("@raycast/utils");var $=(0,Q.withAccessToken)(j);var W=require("@raycast/utils");function K(){let{github:t}=I(),{data:o}=(0,W.useCachedPromise)(async()=>(await t.getViewer()).viewer);return o}var l=require("react/jsx-runtime"),b=(0,u.getPreferenceValues)();function Ut(){let{octokit:t}=I(),o=K(),e=(0,Z.useMemo)(()=>b.repositoryList?b.repositoryList.split(",").map(s=>s.trim()).filter(s=>s.length>0):[],[b.repositoryList]),{data:a,isLoading:r,mutate:n}=(0,Y.useCachedPromise)(async()=>{let c=await t.paginate(t.activity.listNotificationsForAuthenticatedUser,{per_page:50});return b.repositoryFilterMode!=="all"&&e.length>0&&(b.repositoryFilterMode==="include"?c=c.filter(y=>e.some(S=>S.toLowerCase()===y.repository.full_name.toLowerCase())):c=c.filter(y=>!e.some(S=>S.toLowerCase()===y.repository.full_name.toLowerCase()))),Promise.all(c.map(async y=>{let S=await z(y);return{...y,icon:S}}))}),M=a&&a.length>0;async function X(){try{await n(t.activity.markNotificationsAsRead(),{optimisticUpdate(){return[]}}),(0,u.showToast)({style:u.Toast.Style.Success,title:"Marked all notifications as read"})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not mark all notifications as read"})}}async function J(s){try{await n((async()=>{s.subject.type==="RepositoryInvitation"?(0,u.open)(`${s.repository.html_url}/invitations`):(await(0,u.open)(await k(s,o?.id)),await t.activity.markThreadAsRead({thread_id:parseInt(s.id)}))})(),{optimisticUpdate(y){return y?.filter(S=>S.id!==s.id)??[]}})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not open notification"})}}async function ee(s){try{await n(t.activity.markThreadAsRead({thread_id:parseInt(s.id)}),{optimisticUpdate(c){return c?.filter(y=>y.id!==s.id)??[]}})}catch{(0,u.showToast)({style:u.Toast.Style.Failure,title:"Could not mark notification as read"})}}return!b.alwaysShow&&!r&&a&&a.length===0?null:(0,l.jsxs)(u.MenuBarExtra,{icon:U(M),title:b.showUnreadCount&&M?String(a.length):void 0,isLoading:r,children:[(0,l.jsx)(u.MenuBarExtra.Item,{icon:U(),title:"Open GitHub Notifications",shortcut:u.Keyboard.Shortcut.Common.Open,onAction:()=>(0,u.open)("https://github.com/notifications")}),(0,l.jsx)(u.MenuBarExtra.Section,{children:M?a.map(s=>{let c=s.subject.title,y=new Date(s.updated_at),S=H(y);return(0,l.jsx)(u.MenuBarExtra.Item,{icon:{source:s.icon.value.source,tintColor:u.Color.PrimaryText},title:c,subtitle:G(s),tooltip:S,onAction:()=>J(s),alternate:(0,l.jsx)(u.MenuBarExtra.Item,{icon:{source:s.icon.value.source,tintColor:u.Color.PrimaryText},title:c,subtitle:"Mark as Read",tooltip:S,onAction:()=>ee(s)})},s.id)}):(0,l.jsx)(u.MenuBarExtra.Item,{title:"No Unread Notifications"})}),(0,l.jsxs)(u.MenuBarExtra.Section,{children:[M?(0,l.jsx)(u.MenuBarExtra.Item,{title:"Mark All as Read",icon:u.Icon.Checkmark,shortcut:{macOS:{modifiers:["cmd"],key:"i"},Windows:{modifiers:["ctrl"],key:"i"}},onAction:X}):null,(0,l.jsx)(u.MenuBarExtra.Item,{title:"View All Notifications",icon:u.Icon.Eye,shortcut:u.Keyboard.Shortcut.Common.OpenWith,onAction:()=>(0,u.launchCommand)({name:"notifications",type:u.LaunchType.UserInitiated})}),(0,l.jsx)(u.MenuBarExtra.Item,{title:"Configure Command",icon:u.Icon.Gear,shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},onAction:u.openCommandPreferences,alternate:(0,l.jsx)(u.MenuBarExtra.Item,{title:"Configure Extension",icon:u.Icon.Gear,onAction:u.openExtensionPreferences})})]})]})}var xt=$(Ut);
