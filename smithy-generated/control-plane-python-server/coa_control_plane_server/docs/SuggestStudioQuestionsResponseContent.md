# SuggestStudioQuestionsResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**turn_id** | **str** | The turn that suggests the questions. | 
**seq** | **float** | Seq of the turn&#39;s first event. | 

## Example

```python
from coa_control_plane_server.models.suggest_studio_questions_response_content import SuggestStudioQuestionsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of SuggestStudioQuestionsResponseContent from a JSON string
suggest_studio_questions_response_content_instance = SuggestStudioQuestionsResponseContent.from_json(json)
# print the JSON string representation of the object
print(SuggestStudioQuestionsResponseContent.to_json())

# convert the object into a dict
suggest_studio_questions_response_content_dict = suggest_studio_questions_response_content_instance.to_dict()
# create an instance of SuggestStudioQuestionsResponseContent from a dict
suggest_studio_questions_response_content_from_dict = SuggestStudioQuestionsResponseContent.from_dict(suggest_studio_questions_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


